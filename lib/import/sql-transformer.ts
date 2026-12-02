/**
 * SQL Transformer Service
 * Transforms parsed SQL statements to resolve ID conflicts and apply fixes
 */

import { PrismaClient } from '@prisma/client';
import { ParsedStatement, TransformConfig } from './types';
import { SERVICE_TABLES, LAB_SOURCE_MAP, SPECIAL_TABLE_REG, LAB_TABLE, COLUMN_FIXES } from './constants';

/**
 * Fetches maximum ID values from all service tables
 * Returns 0 for empty tables
 * 
 * @param prisma - Prisma client instance
 * @returns Record mapping table names to their maximum ID values
 */
export async function fetchMaxIds(prisma: PrismaClient): Promise<Record<string, number>> {
    const maxIds: Record<string, number> = {};

    // Query each service table for its maximum ID
    for (const tableName of SERVICE_TABLES) {
        try {
            let maxId = 0;

            // Map table names to Prisma model names
            const modelMap: Record<string, string> = {
                'TBL_ANC': 'anc',
                'TBL_PNC': 'pnc',
                'TBL_DELIVERY': 'delivery',
                'TBL_FP': 'fp',
                'TBL_RH': 'rh',
                'TBL_GM': 'gm',
                'TBL_MEDOPD': 'medOpd',
                'TBL_SURGOPD': 'surgOpd',
                'TBL_IPD': 'ipd',
            };

            const modelName = modelMap[tableName];
            if (!modelName) {
                console.warn(`Unknown table name: ${tableName}`);
                maxIds[tableName] = 0;
                continue;
            }

            // Use Prisma's aggregate to find max ID
            const result = await (prisma as any)[modelName].aggregate({
                _max: {
                    id: true,
                },
            });

            // If table is empty or max is null, use 0
            maxId = result._max.id ?? 0;
            maxIds[tableName] = maxId;
        } catch (error) {
            console.warn(`Error fetching max ID for ${tableName}:`, error);
            maxIds[tableName] = 0;
        }
    }

    return maxIds;
}

/**
 * Converts quoted identifiers to uppercase while preserving string literal values
 * Only converts identifiers within quotes, not string values
 * 
 * @param sql - SQL statement
 * @returns SQL with uppercase identifiers
 */
export function convertToUppercase(sql: string): string {
    let result = '';
    let i = 0;

    while (i < sql.length) {
        const char = sql[i];

        // Check for quoted identifier (double quotes or backticks)
        if (char === '"' || char === '`') {
            const quoteChar = char;
            let identifier = quoteChar;
            i++;

            // Collect the identifier content
            while (i < sql.length && sql[i] !== quoteChar) {
                // Handle escaped quotes
                if (sql[i] === '\\' && i + 1 < sql.length) {
                    identifier += sql[i] + sql[i + 1];
                    i += 2;
                } else {
                    identifier += sql[i];
                    i++;
                }
            }

            // Add closing quote
            if (i < sql.length) {
                identifier += sql[i];
                i++;
            }

            // Convert identifier content to uppercase (but keep quotes as-is)
            const content = identifier.slice(1, -1); // Remove quotes
            const uppercased = quoteChar + content.toUpperCase() + quoteChar;
            result += uppercased;
        }
        // Check for string literal (single quotes) - preserve as-is
        else if (char === "'") {
            result += char;
            i++;

            // Copy string literal without modification
            while (i < sql.length && sql[i] !== "'") {
                // Handle escaped quotes
                if (sql[i] === '\\' && i + 1 < sql.length) {
                    result += sql[i] + sql[i + 1];
                    i += 2;
                } else {
                    result += sql[i];
                    i++;
                }
            }

            // Add closing quote
            if (i < sql.length) {
                result += sql[i];
                i++;
            }
        }
        // Regular character
        else {
            result += char;
            i++;
        }
    }

    return result;
}

/**
 * Converts all double quotes to backticks in SQL output
 * Used for MySQL identifier quoting convention
 * 
 * @param sql - SQL statement
 * @returns SQL with backticks instead of double quotes
 */
export function convertToBackticks(sql: string): string {
    return sql.replace(/"/g, '`');
}

/**
 * Remaps ID for service table INSERT statements
 * Assigns sequential IDs starting from max+1 and stores mappings
 * 
 * @param stmt - Parsed INSERT statement
 * @param config - Transform configuration with max IDs and mappings
 * @param auditLog - Optional array to collect audit log entries
 * @returns Modified statement with remapped ID
 */
export function remapServiceTableId(
    stmt: ParsedStatement,
    config: TransformConfig,
    auditLog: string[] = []
): ParsedStatement {
    if (stmt.type !== 'insert' || !stmt.tableName || !stmt.columns || !stmt.values) {
        return stmt;
    }

    const tableName = stmt.tableName.toUpperCase();

    // Check if this is a service table
    if (!SERVICE_TABLES.includes(tableName as any)) {
        return stmt;
    }

    // Find the ID column index
    const idColumnIndex = stmt.columns.findIndex(col => col.toUpperCase() === 'ID');
    if (idColumnIndex === -1) {
        // No ID column, return as-is
        return stmt;
    }

    // Get the old ID value
    const oldId = stmt.values[idColumnIndex];

    // Initialize next ID if not set
    if (!config.nextIds[tableName]) {
        config.nextIds[tableName] = (config.maxIds[tableName] || 0) + 1;
    }

    // Assign new ID
    const newId = config.nextIds[tableName];

    // Store mapping
    if (!config.idMaps[tableName]) {
        config.idMaps[tableName] = {};
    }
    config.idMaps[tableName][oldId] = newId.toString();

    // Log ID remapping to audit log
    if (auditLog.length > 0 || auditLog) {
        auditLog.push(`ID_REMAP: ${tableName} - Old ID: ${oldId} -> New ID: ${newId}`);
    }

    // Increment next ID
    config.nextIds[tableName]++;

    // Create new values array with remapped ID
    const newValues = [...stmt.values];
    newValues[idColumnIndex] = newId.toString();

    return {
        ...stmt,
        values: newValues,
    };
}

/**
 * Handles special processing for TBL_REG table
 * Removes ID column and uses INSERT IGNORE
 * 
 * @param stmt - Parsed INSERT statement
 * @returns Modified statement with ID removed and INSERT IGNORE
 */
export function handleTblRegSpecial(stmt: ParsedStatement): ParsedStatement {
    if (stmt.type !== 'insert' || !stmt.tableName || !stmt.columns || !stmt.values) {
        return stmt;
    }

    const tableName = stmt.tableName.toUpperCase();

    // Check if this is TBL_REG
    if (tableName !== SPECIAL_TABLE_REG) {
        return stmt;
    }

    // Find the ID column index
    const idColumnIndex = stmt.columns.findIndex(col => col.toUpperCase() === 'ID');
    if (idColumnIndex === -1) {
        // No ID column, just return with INSERT IGNORE
        return stmt;
    }

    // Remove ID column and value
    const newColumns = stmt.columns.filter((_, index) => index !== idColumnIndex);
    const newValues = stmt.values.filter((_, index) => index !== idColumnIndex);

    return {
        ...stmt,
        columns: newColumns,
        values: newValues,
    };
}

/**
 * Synchronizes lab record IDs with their source service record IDs
 * Extracts LABSSOURCE, maps to service table, and replaces lab ID
 * 
 * @param stmt - Parsed INSERT statement for TBL_LAB
 * @param config - Transform configuration with ID mappings
 * @param warnings - Array to collect warning messages
 * @returns Modified statement with synchronized lab ID
 */
export function syncLabId(
    stmt: ParsedStatement,
    config: TransformConfig,
    warnings: string[] = []
): ParsedStatement {
    if (stmt.type !== 'insert' || !stmt.tableName || !stmt.columns || !stmt.values) {
        return stmt;
    }

    const tableName = stmt.tableName.toUpperCase();

    // Check if this is TBL_LAB
    if (tableName !== LAB_TABLE) {
        return stmt;
    }

    // Find LABSSOURCE column
    const labSourceIndex = stmt.columns.findIndex(col => col.toUpperCase() === 'LABSSOURCE');
    if (labSourceIndex === -1) {
        warnings.push(`Warning: TBL_LAB insert missing LABSSOURCE column at line ${stmt.lineNumber}`);
        return stmt;
    }

    // Get LABSSOURCE value (remove quotes if present)
    let labSource = stmt.values[labSourceIndex];
    labSource = labSource.replace(/^['"]|['"]$/g, '');

    // Map source to service table
    const serviceTable = LAB_SOURCE_MAP[labSource];
    if (!serviceTable) {
        warnings.push(`Warning: Unknown LABSSOURCE value '${labSource}' at line ${stmt.lineNumber}`);
        return stmt;
    }

    // Find ID column
    const idColumnIndex = stmt.columns.findIndex(col => col.toUpperCase() === 'ID');
    if (idColumnIndex === -1) {
        warnings.push(`Warning: TBL_LAB insert missing ID column at line ${stmt.lineNumber}`);
        return stmt;
    }

    // Get old lab ID
    const oldLabId = stmt.values[idColumnIndex];

    // Look up mapped service ID
    const serviceIdMap = config.idMaps[serviceTable];
    if (!serviceIdMap || !serviceIdMap[oldLabId]) {
        warnings.push(
            `Warning: No ID mapping found for ${serviceTable} ID ${oldLabId} at line ${stmt.lineNumber}. ` +
            `Keeping original ID.`
        );
        return stmt;
    }

    // Replace lab ID with mapped service ID
    const newLabId = serviceIdMap[oldLabId];
    const newValues = [...stmt.values];
    newValues[idColumnIndex] = newLabId;

    return {
        ...stmt,
        values: newValues,
    };
}

/**
 * Applies column name typo fixes to SQL content
 * Replaces known incorrect column names with correct ones
 * 
 * @param sql - SQL statement
 * @returns SQL with column name fixes applied
 */
export function applyColumnFixes(sql: string): string {
    let result = sql;

    // Apply each column fix
    for (const [incorrect, correct] of Object.entries(COLUMN_FIXES)) {
        // Use global case-insensitive replacement
        const regex = new RegExp(incorrect, 'gi');
        result = result.replace(regex, correct);
    }

    return result;
}

/**
 * Main orchestrator function that transforms a parsed SQL statement
 * Applies all transformations in the correct order
 * 
 * @param stmt - Parsed SQL statement
 * @param config - Transform configuration
 * @param warnings - Array to collect warning messages
 * @param auditLog - Optional array to collect audit log entries
 * @returns Transformed SQL string
 */
export function transformStatement(
    stmt: ParsedStatement,
    config: TransformConfig,
    warnings: string[] = [],
    auditLog: string[] = []
): string {
    // Start with the original statement
    let currentStmt = stmt;

    // Only transform INSERT statements
    if (stmt.type === 'insert' && stmt.tableName && stmt.columns && stmt.values) {
        const tableName = stmt.tableName.toUpperCase();

        // Track table counts
        if (!config.tableCounts[tableName]) {
            config.tableCounts[tableName] = 0;
        }
        config.tableCounts[tableName]++;

        // Apply transformations in order:

        // 1. Handle TBL_REG special case (remove ID, use INSERT IGNORE)
        if (tableName === SPECIAL_TABLE_REG) {
            currentStmt = handleTblRegSpecial(currentStmt);
        }
        // 2. Remap service table IDs
        else if (SERVICE_TABLES.includes(tableName as any)) {
            currentStmt = remapServiceTableId(currentStmt, config, auditLog);
        }
        // 3. Synchronize lab IDs
        else if (tableName === LAB_TABLE) {
            currentStmt = syncLabId(currentStmt, config, warnings);
            // Log warnings to audit log
            if (warnings.length > 0 && auditLog.length >= 0) {
                const lastWarning = warnings[warnings.length - 1];
                auditLog.push(`WARNING: ${lastWarning}`);
            }
        }

        // Reconstruct SQL from transformed statement
        if (currentStmt.columns && currentStmt.values) {
            const columnsStr = currentStmt.columns.map(c => `"${c}"`).join(', ');
            const valuesStr = currentStmt.values.join(', ');

            // Use INSERT IGNORE for TBL_REG
            const insertKeyword = tableName === SPECIAL_TABLE_REG ? 'INSERT IGNORE' : 'INSERT';

            let sql = `${insertKeyword} INTO "${currentStmt.tableName}" (${columnsStr}) VALUES (${valuesStr});`;

            // 4. Apply column name fixes
            sql = applyColumnFixes(sql);

            // 5. Convert identifiers to uppercase
            sql = convertToUppercase(sql);

            // 6. Convert double quotes to backticks
            sql = convertToBackticks(sql);

            return sql;
        }
    }

    // For non-INSERT statements or statements without proper structure,
    // just apply basic transformations
    let sql = stmt.raw;

    // Apply column name fixes
    sql = applyColumnFixes(sql);

    // Convert identifiers to uppercase
    sql = convertToUppercase(sql);

    // Convert double quotes to backticks
    sql = convertToBackticks(sql);

    return sql;
}
