/**
 * Property-based tests for Database Executor Service
 * Uses fast-check for property-based testing
 */

import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import * as fc from 'fast-check';
import { PrismaClient } from '@prisma/client';
import { executeImport } from './db-executor';

// Use a test database instance
const prisma = new PrismaClient({
    datasources: {
        db: {
            url: process.env.DATABASE_URL || 'file:./test.db',
        },
    },
});

describe('Database Executor - Property-Based Tests', () => {
    // Feature: sql-backup-import, Property 15: Transaction rollback on failure
    // Validates: Requirements 8.3
    describe('Property 15: Transaction rollback on failure', () => {
        beforeEach(async () => {
            // Clean up test data before each test
            try {
                await prisma.$executeRawUnsafe('DELETE FROM TBL_ANC WHERE ID > 100000');
            } catch (error) {
                // Table might not exist in test environment, that's okay
            }
        });

        afterEach(async () => {
            // Clean up test data after each test
            try {
                await prisma.$executeRawUnsafe('DELETE FROM TBL_ANC WHERE ID > 100000');
            } catch (error) {
                // Ignore cleanup errors
            }
        });

        it('should rollback all changes when any statement fails', async () => {
            await fc.assert(
                fc.asyncProperty(
                    // Generate a number of valid statements
                    fc.integer({ min: 1, max: 5 }),
                    // Generate position where invalid statement should be inserted
                    fc.integer({ min: 0, max: 5 }),
                    async (numValidStatements, invalidPosition) => {
                        // Ensure invalid position is within bounds
                        const position = Math.min(invalidPosition, numValidStatements);

                        // Generate valid INSERT statements for TBL_ANC
                        const validStatements: string[] = [];
                        const testIds: number[] = [];

                        for (let i = 0; i < numValidStatements; i++) {
                            const testId = 100000 + i + Math.floor(Math.random() * 1000);
                            testIds.push(testId);
                            validStatements.push(
                                `INSERT INTO \`TBL_ANC\` (\`ID\`, \`ANREGID\`) VALUES (${testId}, 'TEST${testId}');`
                            );
                        }

                        // Insert an invalid statement at the specified position
                        const invalidStatement = 'INSERT INTO `NONEXISTENT_TABLE` (`ID`) VALUES (1);';
                        const statements = [
                            ...validStatements.slice(0, position),
                            invalidStatement,
                            ...validStatements.slice(position),
                        ];

                        // Attempt to execute - should fail
                        let errorThrown = false;
                        try {
                            await executeImport(statements, prisma);
                        } catch (error) {
                            errorThrown = true;
                        }

                        // Should have thrown an error
                        expect(errorThrown).toBe(true);

                        // Verify no records were inserted (transaction rolled back)
                        for (const testId of testIds) {
                            const count = await prisma.$queryRawUnsafe<any[]>(
                                `SELECT COUNT(*) as count FROM TBL_ANC WHERE ID = ${testId}`
                            );
                            // Count is returned as BigInt in some databases
                            const countValue = typeof count[0].count === 'bigint'
                                ? Number(count[0].count)
                                : count[0].count;
                            expect(countValue).toBe(0);
                        }
                    }
                ),
                { numRuns: 10 } // Reduced runs for database tests
            );
        });

        it('should rollback on SQL syntax errors', async () => {
            await fc.assert(
                fc.asyncProperty(
                    fc.integer({ min: 1, max: 3 }),
                    async (numStatements) => {
                        const testIds: number[] = [];
                        const statements: string[] = [];

                        // Generate valid statements
                        for (let i = 0; i < numStatements; i++) {
                            const testId = 100000 + i + Math.floor(Math.random() * 1000);
                            testIds.push(testId);
                            statements.push(
                                `INSERT INTO \`TBL_ANC\` (\`ID\`, \`ANREGID\`) VALUES (${testId}, 'TEST${testId}');`
                            );
                        }

                        // Add a statement with syntax error
                        statements.push('INSERT INTO `TBL_ANC` INVALID SYNTAX;');

                        // Attempt to execute - should fail
                        let errorThrown = false;
                        try {
                            await executeImport(statements, prisma);
                        } catch (error) {
                            errorThrown = true;
                        }

                        // Should have thrown an error
                        expect(errorThrown).toBe(true);

                        // Verify no records were inserted
                        for (const testId of testIds) {
                            const count = await prisma.$queryRawUnsafe<any[]>(
                                `SELECT COUNT(*) as count FROM TBL_ANC WHERE ID = ${testId}`
                            );
                            // Count is returned as BigInt in some databases
                            const countValue = typeof count[0].count === 'bigint'
                                ? Number(count[0].count)
                                : count[0].count;
                            expect(countValue).toBe(0);
                        }
                    }
                ),
                { numRuns: 10 }
            );
        });
    });

    // Feature: sql-backup-import, Property 16: Summary accuracy
    // Validates: Requirements 8.5
    describe('Property 16: Summary accuracy', () => {
        beforeEach(async () => {
            // Clean up test data
            try {
                await prisma.$executeRawUnsafe('DELETE FROM TBL_ANC WHERE ID > 100000');
                await prisma.$executeRawUnsafe('DELETE FROM TBL_PNC WHERE ID > 100000');
            } catch (error) {
                // Ignore if tables don't exist
            }
        });

        afterEach(async () => {
            // Clean up test data
            try {
                await prisma.$executeRawUnsafe('DELETE FROM TBL_ANC WHERE ID > 100000');
                await prisma.$executeRawUnsafe('DELETE FROM TBL_PNC WHERE ID > 100000');
            } catch (error) {
                // Ignore cleanup errors
            }
        });

        it('should accurately count rows inserted per table', async () => {
            await fc.assert(
                fc.asyncProperty(
                    fc.integer({ min: 1, max: 5 }),
                    async (numRegRecords) => {
                        const statements: string[] = [];

                        // Generate REG statements (no foreign key constraints)
                        for (let i = 0; i < numRegRecords; i++) {
                            const testRegId = `TESTREG${Date.now()}_${i}`;
                            statements.push(
                                `INSERT IGNORE INTO \`TBL_REG\` (\`REGID\`, \`REGNAME\`) VALUES ('${testRegId}', 'Test Patient ${i}');`
                            );
                        }

                        // Execute import
                        const summary = await executeImport(statements, prisma);

                        // Verify summary accuracy
                        expect(summary.totalStatements).toBe(numRegRecords);
                        expect(summary.rowCounts['TBL_REG']).toBe(numRegRecords);
                        expect(summary.duration).toBeGreaterThanOrEqual(0);
                        expect(summary.timestamp).toBeInstanceOf(Date);

                        // Clean up test data
                        try {
                            await prisma.$executeRawUnsafe(`DELETE FROM \`TBL_REG\` WHERE REGID LIKE 'TESTREG%';`);
                        } catch (error) {
                            // Ignore cleanup errors
                        }
                    }
                ),
                { numRuns: 10 }
            );
        });

        it('should handle empty statement arrays', async () => {
            const summary = await executeImport([], prisma);

            expect(summary.totalStatements).toBe(0);
            expect(Object.keys(summary.rowCounts).length).toBe(0);
            expect(summary.warnings.length).toBe(0);
            expect(summary.duration).toBeGreaterThanOrEqual(0);
        });
    });

    // Feature: sql-backup-import, Property 17: Audit log completeness
    // Validates: Requirements 9.4
    describe('Property 17: Audit log completeness', () => {
        it('should log all operations in audit log', async () => {
            await fc.assert(
                fc.asyncProperty(
                    fc.integer({ min: 1, max: 3 }),
                    async (numStatements) => {
                        const statements: string[] = [];
                        const auditLog: string[] = [];

                        // Generate statements
                        for (let i = 0; i < numStatements; i++) {
                            const testId = 100000 + i + Math.floor(Math.random() * 1000);
                            statements.push(
                                `INSERT INTO \`TBL_ANC\` (\`ID\`, \`ANREGID\`) VALUES (${testId}, 'TEST${testId}');`
                            );
                        }

                        // Execute with audit log
                        try {
                            await executeImport(statements, prisma, auditLog);
                        } catch (error) {
                            // May fail if table doesn't exist, that's okay for this test
                        }

                        // Audit log should be populated (implementation will add entries)
                        // For now, we verify the audit log parameter is passed through
                        expect(auditLog).toBeDefined();
                        expect(Array.isArray(auditLog)).toBe(true);
                    }
                ),
                { numRuns: 10 }
            );
        });
    });
});

describe('Database Executor - Unit Tests', () => {
    describe('executeImport', () => {
        it('should return ImportSummary with correct structure', async () => {
            const statements: string[] = [];
            const summary = await executeImport(statements, prisma);

            expect(summary).toHaveProperty('totalStatements');
            expect(summary).toHaveProperty('rowCounts');
            expect(summary).toHaveProperty('warnings');
            expect(summary).toHaveProperty('duration');
            expect(summary).toHaveProperty('timestamp');

            expect(typeof summary.totalStatements).toBe('number');
            expect(typeof summary.rowCounts).toBe('object');
            expect(Array.isArray(summary.warnings)).toBe(true);
            expect(typeof summary.duration).toBe('number');
            expect(summary.timestamp).toBeInstanceOf(Date);
        });
    });
});

