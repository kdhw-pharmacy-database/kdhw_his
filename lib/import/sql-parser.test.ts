/**
 * Property-based tests for SQL Parser Service
 * Uses fast-check for property-based testing
 */

import { describe, it, expect } from 'vitest';
import * as fc from 'fast-check';
import {
    parseInsertStatement,
    parseValues,
    parseSqlLine,
    convertQuotesToBackticks,
    validateInsertStatement,
} from './sql-parser';

/**
 * Helper function to format a parsed INSERT statement back to SQL
 */
function formatInsertStatement(
    tableName: string,
    columns: string[],
    values: string[]
): string {
    const columnsStr = columns.map(c => `"${c}"`).join(', ');
    const valuesStr = values.join(', ');
    return `INSERT INTO "${tableName}" (${columnsStr}) VALUES (${valuesStr});`;
}

describe('SQL Parser - Property-Based Tests', () => {
    // Feature: sql-backup-import, Property 3: Parse-format round trip for INSERT statements
    // Validates: Requirements 3.1, 3.2
    describe('Property 3: Parse-format round trip for INSERT statements', () => {
        it('should parse and reconstruct INSERT statements equivalently', () => {
            fc.assert(
                fc.property(
                    // Generate valid table names (uppercase letters and underscores)
                    fc.stringMatching(/^[A-Z_]+$/),
                    // Generate 1-10 column names
                    fc.array(fc.stringMatching(/^[A-Z_]+$/), { minLength: 1, maxLength: 10 }),
                    // Generate values - mix of numbers, quoted strings, and NULL
                    fc.array(
                        fc.oneof(
                            fc.integer().map(n => n.toString()),
                            // Properly escape strings: escape backslashes first, then quotes
                            fc.string().map(s => `'${s.replace(/\\/g, '\\\\').replace(/'/g, "\\'")}'`),
                            fc.constant('NULL')
                        ),
                        { minLength: 1, maxLength: 10 }
                    ),
                    (tableName, columns, values) => {
                        // Ensure columns and values have same length
                        const matchedValues = values.slice(0, columns.length);
                        if (columns.length > values.length) {
                            // Pad with NULL if needed
                            while (matchedValues.length < columns.length) {
                                matchedValues.push('NULL');
                            }
                        }

                        // Format the INSERT statement
                        const sql = formatInsertStatement(tableName, columns, matchedValues);

                        // Parse it
                        const parsed = parseInsertStatement(sql, 1);

                        // Should successfully parse
                        expect(parsed).not.toBeNull();
                        if (!parsed) return;

                        // Verify components match
                        expect(parsed.type).toBe('insert');
                        expect(parsed.tableName).toBe(tableName);
                        expect(parsed.columns).toEqual(columns);
                        expect(parsed.values).toEqual(matchedValues);

                        // Reconstruct and verify equivalence
                        const reconstructed = formatInsertStatement(
                            parsed.tableName!,
                            parsed.columns!,
                            parsed.values!
                        );
                        expect(reconstructed).toBe(sql);
                    }
                ),
                { numRuns: 100 }
            );
        });
    });

    // Feature: sql-backup-import, Property 4: Non-INSERT passthrough with quote conversion
    // Validates: Requirements 3.4
    describe('Property 4: Non-INSERT passthrough with quote conversion', () => {
        it('should pass through non-INSERT statements with quote conversion', () => {
            fc.assert(
                fc.property(
                    // Generate SQL statements that are NOT INSERT statements
                    fc.oneof(
                        fc.string().map(s => `CREATE TABLE "${s}";`),
                        fc.string().map(s => `DROP TABLE "${s}";`),
                        fc.string().map(s => `ALTER TABLE "${s}" ADD COLUMN "col" INT;`),
                        fc.string().map(s => `SELECT * FROM "${s}";`),
                        fc.string().map(s => `-- Comment with "quotes"`),
                        fc.string().map(s => `SET "variable" = "${s}";`)
                    ),
                    (sql) => {
                        const parsed = parseSqlLine(sql, 1);

                        // Should be parsed as 'other' type
                        expect(parsed.type).toBe('other');

                        // Should have double quotes converted to backticks
                        const expected = sql.replace(/"/g, '`');
                        expect(parsed.raw).toBe(expected);
                    }
                ),
                { numRuns: 100 }
            );
        });
    });

    // Feature: sql-backup-import, Property 5: Malformed statement passthrough
    // Validates: Requirements 3.5
    describe('Property 5: Malformed statement passthrough', () => {
        it('should pass through INSERT statements with column/value mismatch', () => {
            fc.assert(
                fc.property(
                    fc.stringMatching(/^[A-Z_]+$/),
                    fc.array(fc.stringMatching(/^[A-Z_]+$/), { minLength: 2, maxLength: 10 }),
                    fc.array(
                        fc.oneof(
                            fc.integer().map(n => n.toString()),
                            fc.constant('NULL')
                        ),
                        { minLength: 1, maxLength: 10 }
                    ),
                    (tableName, columns, values) => {
                        // Ensure mismatch: columns.length !== values.length
                        const mismatchedValues = values.length === columns.length
                            ? values.slice(0, -1) // Remove one value to create mismatch
                            : values;

                        if (mismatchedValues.length === columns.length) {
                            // Skip if they happen to match
                            return;
                        }

                        const sql = formatInsertStatement(tableName, columns, mismatchedValues);
                        const parsed = parseSqlLine(sql, 1);

                        // Should be treated as 'other' type due to mismatch
                        expect(parsed.type).toBe('other');

                        // Should have quotes converted
                        const expected = sql.replace(/"/g, '`');
                        expect(parsed.raw).toBe(expected);
                    }
                ),
                { numRuns: 100 }
            );
        });
    });
});

describe('SQL Parser - Unit Tests', () => {
    describe('parseValues', () => {
        it('should parse simple comma-separated values', () => {
            const result = parseValues('1, 2, 3');
            expect(result).toEqual(['1', '2', '3']);
        });

        it('should handle quoted strings with commas', () => {
            const result = parseValues("'hello, world', 'test'");
            expect(result).toEqual(["'hello, world'", "'test'"]);
        });

        it('should handle escaped quotes', () => {
            const result = parseValues("'it\\'s', 'test'");
            expect(result).toEqual(["'it\\'s'", "'test'"]);
        });

        it('should handle backslashes', () => {
            const result = parseValues("'path\\\\to\\\\file', 'test'");
            expect(result).toEqual(["'path\\\\to\\\\file'", "'test'"]);
        });

        it('should handle NULL values', () => {
            const result = parseValues('1, NULL, 3');
            expect(result).toEqual(['1', 'NULL', '3']);
        });
    });

    describe('parseInsertStatement', () => {
        it('should parse valid INSERT statement', () => {
            const sql = 'INSERT INTO "TBL_TEST" ("ID", "NAME") VALUES (1, \'test\');';
            const result = parseInsertStatement(sql, 1);

            expect(result).not.toBeNull();
            expect(result?.type).toBe('insert');
            expect(result?.tableName).toBe('TBL_TEST');
            expect(result?.columns).toEqual(['ID', 'NAME']);
            expect(result?.values).toEqual(['1', "'test'"]);
        });

        it('should return null for non-INSERT statements', () => {
            const sql = 'CREATE TABLE "test" (id INT);';
            const result = parseInsertStatement(sql, 1);
            expect(result).toBeNull();
        });
    });

    describe('convertQuotesToBackticks', () => {
        it('should convert double quotes to backticks', () => {
            const sql = 'CREATE TABLE "test" ("id" INT);';
            const result = convertQuotesToBackticks(sql);
            expect(result).toBe('CREATE TABLE `test` (`id` INT);');
        });
    });

    describe('validateInsertStatement', () => {
        it('should return true for matching column/value counts', () => {
            const stmt = {
                type: 'insert' as const,
                tableName: 'TEST',
                columns: ['A', 'B'],
                values: ['1', '2'],
                raw: '',
                lineNumber: 1,
            };
            expect(validateInsertStatement(stmt)).toBe(true);
        });

        it('should return false for mismatched column/value counts', () => {
            const stmt = {
                type: 'insert' as const,
                tableName: 'TEST',
                columns: ['A', 'B'],
                values: ['1'],
                raw: '',
                lineNumber: 1,
            };
            expect(validateInsertStatement(stmt)).toBe(false);
        });
    });
});
