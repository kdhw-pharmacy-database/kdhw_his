/**
 * Database Executor Service
 * Executes transformed SQL statements with transaction support
 */

import { PrismaClient } from '@prisma/client';
import { ImportSummary } from './types';
import { BATCH_SIZE } from './constants';
import { importConfig } from './config';

/**
 * Executes SQL import with transaction support
 * All statements are executed within a single transaction for atomicity
 * On any failure, the entire transaction is rolled back
 * 
 * @param statements - Array of transformed SQL statements to execute
 * @param prisma - Prisma client instance
 * @param auditLog - Optional array to collect audit log entries
 * @returns ImportSummary with execution results
 */
export async function executeImport(
    statements: string[],
    prisma: PrismaClient,
    auditLog: string[] = []
): Promise<ImportSummary> {
    const startTime = Date.now();
    const timestamp = new Date();
    const rowCounts: Record<string, number> = {};
    const warnings: string[] = [];

    // Log import start
    logAuditEntry(auditLog, 'IMPORT_START', `Import started at ${timestamp.toISOString()}`, timestamp);
    logAuditEntry(auditLog, 'TRANSACTION_CONFIG', `Transaction timeout: ${importConfig.importTimeout}ms, Batch size: ${BATCH_SIZE}`, timestamp);

    try {
        // Disable foreign key checks before transaction
        // This must be done outside the transaction to work properly
        await prisma.$queryRawUnsafe('SET FOREIGN_KEY_CHECKS = 0');
        logAuditEntry(auditLog, 'FK_CHECKS_DISABLED', 'Foreign key checks disabled', timestamp);

        try {
            // Execute all statements within a transaction with extended timeout
            await prisma.$transaction(async (tx) => {
                // Process statements in batches
                for (let i = 0; i < statements.length; i += BATCH_SIZE) {
                    const batch = statements.slice(i, i + BATCH_SIZE);
                    await executeBatch(batch, tx, rowCounts, auditLog, timestamp);

                    // Log batch completion
                    logAuditEntry(
                        auditLog,
                        'BATCH_COMPLETE',
                        `Batch ${Math.floor(i / BATCH_SIZE) + 1} completed (${batch.length} statements)`,
                        timestamp
                    );
                }
            }, {
                maxWait: 30000, // Maximum time to wait for a transaction slot (30 seconds)
                timeout: importConfig.importTimeout, // Maximum time the transaction can run (configurable, default 30 minutes)
            });
        } finally {
            // Re-enable foreign key checks after transaction
            await prisma.$queryRawUnsafe('SET FOREIGN_KEY_CHECKS = 1');
            logAuditEntry(auditLog, 'FK_CHECKS_ENABLED', 'Foreign key checks re-enabled', timestamp);
        }

        const duration = Date.now() - startTime;

        // Log import completion
        logAuditEntry(
            auditLog,
            'IMPORT_COMPLETE',
            `Import completed successfully. Duration: ${duration}ms, Total statements: ${statements.length}`,
            timestamp
        );

        return {
            totalStatements: statements.length,
            rowCounts,
            warnings,
            duration,
            timestamp,
        };
    } catch (error) {
        // Log import failure
        logAuditEntry(
            auditLog,
            'IMPORT_FAILED',
            `Import failed: ${error instanceof Error ? error.message : String(error)}`,
            timestamp
        );

        // Transaction will automatically rollback on error
        throw error;
    }
}

/**
 * Executes a batch of SQL statements
 * Tracks row counts per table
 * 
 * @param batch - Array of SQL statements to execute
 * @param tx - Prisma transaction client
 * @param rowCounts - Record to track row counts per table
 * @param auditLog - Array to collect audit log entries
 * @param timestamp - Timestamp for audit log entries
 */
async function executeBatch(
    batch: string[],
    tx: any,
    rowCounts: Record<string, number>,
    auditLog: string[],
    timestamp: Date
): Promise<void> {
    for (const statement of batch) {
        // Skip empty statements
        if (!statement.trim()) {
            continue;
        }

        // Skip SQL comments
        if (statement.trim().startsWith('--')) {
            continue;
        }

        // Execute the raw SQL statement
        // Use $queryRawUnsafe instead of $executeRawUnsafe to avoid prepared statement issues
        await tx.$queryRawUnsafe(statement);

        // Extract table name and update count
        const tableName = extractTableName(statement);
        if (tableName) {
            rowCounts[tableName] = (rowCounts[tableName] || 0) + 1;

            // Log statement execution
            logAuditEntry(
                auditLog,
                'STATEMENT_EXECUTED',
                `Inserted row into ${tableName}`,
                timestamp
            );
        }
    }
}

/**
 * Extracts table name from SQL statement
 * Supports INSERT and INSERT IGNORE statements
 * 
 * @param statement - SQL statement
 * @returns Table name or null if not found
 */
function extractTableName(statement: string): string | null {
    // Pattern: INSERT [IGNORE] INTO `table` or "table"
    const pattern = /INSERT(?:\s+IGNORE)?\s+INTO\s+[`"]([^`"]+)[`"]/i;
    const match = statement.match(pattern);
    return match ? match[1] : null;
}

/**
 * Logs an audit entry with timestamp and event type
 * 
 * @param auditLog - Array to collect audit log entries
 * @param eventType - Type of event being logged
 * @param message - Descriptive message
 * @param timestamp - Timestamp for the event
 */
export function logAuditEntry(
    auditLog: string[],
    eventType: string,
    message: string,
    timestamp: Date
): void {
    const entry = `[${timestamp.toISOString()}] [${eventType}] ${message}`;
    auditLog.push(entry);
}
