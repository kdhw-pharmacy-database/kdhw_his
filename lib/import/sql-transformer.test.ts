/**
 * Property-based tests for SQL Transformer Service
 * Uses fast-check for property-based testing
 */

import { describe, it, expect } from 'vitest';
import * as fc from 'fast-check';
import { convertToUppercase, convertToBackticks, remapServiceTableId, handleTblRegSpecial, syncLabId, applyColumnFixes, transformStatement } from './sql-transformer';
import { ParsedStatement, TransformConfig } from './types';
import { SERVICE_TABLES, SPECIAL_TABLE_REG, LAB_SOURCE_MAP, LAB_TABLE, COLUMN_FIXES } from './constants';

describe('SQL Transformer - Property-Based Tests', () => {
    // Feature: sql-backup-import, Property 6: Identifier uppercase conversion
    // Validates: Requirements 4.1, 4.2
    describe('Property 6: Identifier uppercase conversion', () => {
        it('should convert quoted identifiers to uppercase while preserving string literals', () => {
            fc.assert(
                fc.property(
                    // Generate identifiers (alphanumeric with underscores)
                    fc.array(fc.stringMatching(/^[a-zA-Z_][a-zA-Z0-9_]*$/), { minLength: 1, maxLength: 5 }),
                    // Generate string values (arbitrary strings)
                    fc.array(fc.string(), { minLength: 0, maxLength: 5 }),
                    (identifiers, stringValues) => {
                        // Build SQL with clear separation between identifiers and string literals
                        // Format: "id1" "id2" 'string1' 'string2'
                        const identifierParts = identifiers.map(id => `"${id}"`);
                        const stringParts = stringValues.map(str => `'${str.replace(/\\/g, '\\\\').replace(/'/g, "\\'")}'`);
                        const sql = [...identifierParts, ...stringParts].join(' ');

                        const result = convertToUppercase(sql);

                        // Verify all identifiers are uppercase
                        for (const id of identifiers) {
                            expect(result).toContain(`"${id.toUpperCase()}"`);
                        }

                        // Verify all string literals are preserved
                        for (const str of stringValues) {
                            const escaped = str.replace(/\\/g, '\\\\').replace(/'/g, "\\'");
                            expect(result).toContain(`'${escaped}'`);
                        }
                    }
                ),
                { numRuns: 100 }
            );
        });

        it('should handle mixed identifiers and string literals correctly', () => {
            fc.assert(
                fc.property(
                    fc.stringMatching(/^[a-z_]+$/),
                    fc.string(),
                    (identifier, stringValue) => {
                        // Create SQL with both identifier and string literal
                        const sql = `INSERT INTO "${identifier}" VALUES ('${stringValue.replace(/'/g, "\\'")}');`;
                        const result = convertToUppercase(sql);

                        // Identifier should be uppercase
                        expect(result).toContain(`"${identifier.toUpperCase()}"`);

                        // String literal should be preserved
                        expect(result).toContain(`'${stringValue.replace(/'/g, "\\'")}'`);
                    }
                ),
                { numRuns: 100 }
            );
        });
    });

    // Feature: sql-backup-import, Property 7: Backtick quoting in output
    // Validates: Requirements 4.3
    describe('Property 7: Backtick quoting in output', () => {
        it('should replace all double quotes with backticks', () => {
            fc.assert(
                fc.property(
                    // Generate SQL with double quotes
                    fc.array(
                        fc.oneof(
                            fc.stringMatching(/^[a-zA-Z_][a-zA-Z0-9_]*$/).map(id => `"${id}"`),
                            fc.constantFrom('INSERT', 'INTO', 'VALUES', 'SELECT', 'FROM', 'WHERE', '=', ',', '(', ')')
                        ),
                        { minLength: 1, maxLength: 20 }
                    ),
                    (parts) => {
                        const sql = parts.join(' ');
                        const result = convertToBackticks(sql);

                        // Should not contain any double quotes
                        expect(result).not.toContain('"');

                        // Count double quotes in original and backticks in result
                        const doubleQuoteCount = (sql.match(/"/g) || []).length;
                        const backtickCount = (result.match(/`/g) || []).length;

                        // Should have same number of backticks as original double quotes
                        expect(backtickCount).toBe(doubleQuoteCount);
                    }
                ),
                { numRuns: 100 }
            );
        });
    });

    // Feature: sql-backup-import, Property 2: ID remapping starts from max plus one
    // Validates: Requirements 2.4, 5.1
    describe('Property 2: ID remapping starts from max plus one', () => {
        it('should assign first remapped ID as max+1', () => {
            fc.assert(
                fc.property(
                    // Generate a service table name
                    fc.constantFrom(...SERVICE_TABLES),
                    // Generate a max ID value
                    fc.integer({ min: 0, max: 10000 }),
                    // Generate an old ID
                    fc.integer({ min: 1, max: 1000 }),
                    (tableName, maxId, oldId) => {
                        const config: TransformConfig = {
                            maxIds: { [tableName]: maxId },
                            idMaps: {},
                            nextIds: {},
                            tableCounts: {},
                        };

                        const stmt: ParsedStatement = {
                            type: 'insert',
                            tableName,
                            columns: ['ID', 'NAME'],
                            values: [oldId.toString(), "'test'"],
                            raw: '',
                            lineNumber: 1,
                        };

                        const result = remapServiceTableId(stmt, config);

                        // First remapped ID should be max + 1
                        expect(result.values?.[0]).toBe((maxId + 1).toString());
                        expect(config.nextIds[tableName]).toBe(maxId + 2);
                    }
                ),
                { numRuns: 100 }
            );
        });
    });

    // Feature: sql-backup-import, Property 8: Sequential ID assignment
    // Validates: Requirements 5.1, 5.3
    describe('Property 8: Sequential ID assignment', () => {
        it('should assign sequential IDs for multiple inserts', () => {
            fc.assert(
                fc.property(
                    fc.constantFrom(...SERVICE_TABLES),
                    fc.integer({ min: 0, max: 1000 }),
                    fc.array(fc.integer({ min: 1, max: 10000 }), { minLength: 1, maxLength: 10 }),
                    (tableName, maxId, oldIds) => {
                        const config: TransformConfig = {
                            maxIds: { [tableName]: maxId },
                            idMaps: {},
                            nextIds: {},
                            tableCounts: {},
                        };

                        const newIds: number[] = [];

                        for (const oldId of oldIds) {
                            const stmt: ParsedStatement = {
                                type: 'insert',
                                tableName,
                                columns: ['ID', 'NAME'],
                                values: [oldId.toString(), "'test'"],
                                raw: '',
                                lineNumber: 1,
                            };

                            const result = remapServiceTableId(stmt, config);
                            newIds.push(parseInt(result.values?.[0] || '0'));
                        }

                        // Verify sequential assignment: max+1, max+2, ..., max+N
                        for (let i = 0; i < newIds.length; i++) {
                            expect(newIds[i]).toBe(maxId + i + 1);
                        }
                    }
                ),
                { numRuns: 100 }
            );
        });
    });

    // Feature: sql-backup-import, Property 9: ID mapping bidirectionality
    // Validates: Requirements 5.2
    describe('Property 9: ID mapping bidirectionality', () => {
        it('should store bidirectional mapping from old ID to new ID', () => {
            fc.assert(
                fc.property(
                    fc.constantFrom(...SERVICE_TABLES),
                    fc.integer({ min: 0, max: 1000 }),
                    fc.integer({ min: 1, max: 10000 }),
                    (tableName, maxId, oldId) => {
                        const config: TransformConfig = {
                            maxIds: { [tableName]: maxId },
                            idMaps: {},
                            nextIds: {},
                            tableCounts: {},
                        };

                        const stmt: ParsedStatement = {
                            type: 'insert',
                            tableName,
                            columns: ['ID', 'NAME'],
                            values: [oldId.toString(), "'test'"],
                            raw: '',
                            lineNumber: 1,
                        };

                        const result = remapServiceTableId(stmt, config);
                        const newId = result.values?.[0];

                        // Mapping should exist
                        expect(config.idMaps[tableName]).toBeDefined();
                        expect(config.idMaps[tableName][oldId.toString()]).toBe(newId);

                        // Looking up old ID should return new ID
                        expect(config.idMaps[tableName][oldId.toString()]).toBe((maxId + 1).toString());
                    }
                ),
                { numRuns: 100 }
            );
        });
    });

    // Feature: sql-backup-import, Property 10: TBL_REG ID removal
    // Validates: Requirements 5.4
    describe('Property 10: TBL_REG ID removal', () => {
        it('should remove ID column from TBL_REG inserts', () => {
            fc.assert(
                fc.property(
                    fc.integer({ min: 1, max: 10000 }),
                    fc.array(fc.stringMatching(/^[A-Z_]+$/), { minLength: 1, maxLength: 5 }),
                    fc.array(fc.string(), { minLength: 1, maxLength: 5 }),
                    (id, otherColumns, otherValues) => {
                        // Ensure same length
                        const values = otherValues.slice(0, otherColumns.length);
                        while (values.length < otherColumns.length) {
                            values.push("'test'");
                        }

                        const stmt: ParsedStatement = {
                            type: 'insert',
                            tableName: SPECIAL_TABLE_REG,
                            columns: ['ID', ...otherColumns],
                            values: [id.toString(), ...values],
                            raw: '',
                            lineNumber: 1,
                        };

                        const result = handleTblRegSpecial(stmt);

                        // ID column should be removed
                        expect(result.columns).not.toContain('ID');
                        expect(result.columns?.length).toBe(otherColumns.length);

                        // ID value should be removed
                        expect(result.values).not.toContain(id.toString());
                        expect(result.values?.length).toBe(values.length);

                        // Other columns and values should be preserved
                        expect(result.columns).toEqual(otherColumns);
                        expect(result.values).toEqual(values);
                    }
                ),
                { numRuns: 100 }
            );
        });
    });

    // Feature: sql-backup-import, Property 11: Lab source mapping correctness
    // Validates: Requirements 6.2
    describe('Property 11: Lab source mapping correctness', () => {
        it('should correctly map all valid LABSSOURCE values to service tables', () => {
            fc.assert(
                fc.property(
                    fc.constantFrom(...Object.keys(LAB_SOURCE_MAP)),
                    (labSource) => {
                        const expectedTable = LAB_SOURCE_MAP[labSource];
                        expect(expectedTable).toBeDefined();
                        expect(SERVICE_TABLES).toContain(expectedTable as any);
                    }
                ),
                { numRuns: 100 }
            );
        });
    });

    // Feature: sql-backup-import, Property 12: Lab ID synchronization
    // Validates: Requirements 6.3
    describe('Property 12: Lab ID synchronization', () => {
        it('should replace lab ID with mapped service ID when mapping exists', () => {
            fc.assert(
                fc.property(
                    fc.constantFrom(...Object.keys(LAB_SOURCE_MAP)),
                    fc.integer({ min: 1, max: 1000 }),
                    fc.integer({ min: 1001, max: 2000 }),
                    (labSource, oldServiceId, newServiceId) => {
                        const serviceTable = LAB_SOURCE_MAP[labSource];

                        const config: TransformConfig = {
                            maxIds: {},
                            idMaps: {
                                [serviceTable]: {
                                    [oldServiceId.toString()]: newServiceId.toString(),
                                },
                            },
                            nextIds: {},
                            tableCounts: {},
                        };

                        const stmt: ParsedStatement = {
                            type: 'insert',
                            tableName: LAB_TABLE,
                            columns: ['ID', 'LABSSOURCE', 'LABREGID'],
                            values: [oldServiceId.toString(), `'${labSource}'`, "'REG001'"],
                            raw: '',
                            lineNumber: 1,
                        };

                        const warnings: string[] = [];
                        const result = syncLabId(stmt, config, warnings);

                        // Lab ID should be replaced with new service ID
                        expect(result.values?.[0]).toBe(newServiceId.toString());
                        expect(warnings.length).toBe(0);
                    }
                ),
                { numRuns: 100 }
            );
        });
    });

    // Feature: sql-backup-import, Property 13: Lab ID preservation without mapping
    // Validates: Requirements 6.4
    describe('Property 13: Lab ID preservation without mapping', () => {
        it('should preserve lab ID when no mapping exists', () => {
            fc.assert(
                fc.property(
                    fc.constantFrom(...Object.keys(LAB_SOURCE_MAP)),
                    fc.integer({ min: 1, max: 1000 }),
                    (labSource, labId) => {
                        const config: TransformConfig = {
                            maxIds: {},
                            idMaps: {}, // No mappings
                            nextIds: {},
                            tableCounts: {},
                        };

                        const stmt: ParsedStatement = {
                            type: 'insert',
                            tableName: LAB_TABLE,
                            columns: ['ID', 'LABSSOURCE', 'LABREGID'],
                            values: [labId.toString(), `'${labSource}'`, "'REG001'"],
                            raw: '',
                            lineNumber: 1,
                        };

                        const warnings: string[] = [];
                        const result = syncLabId(stmt, config, warnings);

                        // Lab ID should be unchanged
                        expect(result.values?.[0]).toBe(labId.toString());
                        // Should have a warning
                        expect(warnings.length).toBeGreaterThan(0);
                    }
                ),
                { numRuns: 100 }
            );
        });
    });

    // Feature: sql-backup-import, Property 14: Column name typo fixes
    // Validates: Requirements 7.1, 7.2, 7.3
    describe('Property 14: Column name typo fixes', () => {
        it('should replace all known column name typos with correct names', () => {
            fc.assert(
                fc.property(
                    fc.constantFrom(...Object.keys(COLUMN_FIXES)),
                    fc.array(fc.constantFrom('INSERT', 'INTO', 'VALUES', 'SELECT', 'FROM', 'WHERE'), { minLength: 0, maxLength: 5 }),
                    (incorrectColumn, sqlParts) => {
                        const correctColumn = COLUMN_FIXES[incorrectColumn];

                        // Build SQL with the incorrect column name
                        const sql = `${sqlParts.join(' ')} ${incorrectColumn}`;
                        const result = applyColumnFixes(sql);

                        // Should not contain incorrect column name
                        expect(result.toUpperCase()).not.toContain(incorrectColumn.toUpperCase());

                        // Should contain correct column name
                        expect(result.toUpperCase()).toContain(correctColumn.toUpperCase());
                    }
                ),
                { numRuns: 100 }
            );
        });

        it('should handle multiple typos in same SQL statement', () => {
            fc.assert(
                fc.property(
                    fc.array(fc.constantFrom(...Object.keys(COLUMN_FIXES)), { minLength: 1, maxLength: 3 }),
                    (incorrectColumns) => {
                        // Build SQL with multiple incorrect column names
                        const sql = incorrectColumns.join(', ');
                        const result = applyColumnFixes(sql);

                        // All incorrect columns should be replaced
                        for (const incorrect of incorrectColumns) {
                            const correct = COLUMN_FIXES[incorrect];
                            expect(result.toUpperCase()).toContain(correct.toUpperCase());
                        }
                    }
                ),
                { numRuns: 100 }
            );
        });
    });
});

describe('SQL Transformer - Unit Tests', () => {
    describe('convertToUppercase', () => {
        it('should convert double-quoted identifiers to uppercase', () => {
            const sql = 'INSERT INTO "table_name" ("column1", "column2") VALUES (1, 2);';
            const result = convertToUppercase(sql);
            expect(result).toBe('INSERT INTO "TABLE_NAME" ("COLUMN1", "COLUMN2") VALUES (1, 2);');
        });

        it('should convert backtick-quoted identifiers to uppercase', () => {
            const sql = 'INSERT INTO `table_name` (`column1`, `column2`) VALUES (1, 2);';
            const result = convertToUppercase(sql);
            expect(result).toBe('INSERT INTO `TABLE_NAME` (`COLUMN1`, `COLUMN2`) VALUES (1, 2);');
        });

        it('should preserve string literal values', () => {
            const sql = `INSERT INTO "table" ("name") VALUES ('John Doe');`;
            const result = convertToUppercase(sql);
            expect(result).toBe(`INSERT INTO "TABLE" ("NAME") VALUES ('John Doe');`);
        });

        it('should handle mixed case identifiers and string literals', () => {
            const sql = `INSERT INTO "MyTable" ("MyColumn") VALUES ('lowercase value');`;
            const result = convertToUppercase(sql);
            expect(result).toBe(`INSERT INTO "MYTABLE" ("MYCOLUMN") VALUES ('lowercase value');`);
        });

        it('should handle escaped quotes in string literals', () => {
            const sql = `INSERT INTO "table" ("name") VALUES ('It\\'s a test');`;
            const result = convertToUppercase(sql);
            expect(result).toBe(`INSERT INTO "TABLE" ("NAME") VALUES ('It\\'s a test');`);
        });

        it('should handle empty identifiers', () => {
            const sql = 'SELECT "" FROM "table";';
            const result = convertToUppercase(sql);
            expect(result).toBe('SELECT "" FROM "TABLE";');
        });
    });

    describe('convertToBackticks', () => {
        it('should convert all double quotes to backticks', () => {
            const sql = 'INSERT INTO "table" ("col1", "col2") VALUES (1, 2);';
            const result = convertToBackticks(sql);
            expect(result).toBe('INSERT INTO `table` (`col1`, `col2`) VALUES (1, 2);');
        });

        it('should handle SQL with no double quotes', () => {
            const sql = 'SELECT * FROM table;';
            const result = convertToBackticks(sql);
            expect(result).toBe('SELECT * FROM table;');
        });

        it('should convert all double quotes including those in string literals', () => {
            const sql = `INSERT INTO "table" VALUES ('test "value"');`;
            const result = convertToBackticks(sql);
            // All double quotes are converted, even inside string literals
            expect(result).toBe(`INSERT INTO \`table\` VALUES ('test \`value\`');`);
        });
    });

    describe('applyColumnFixes', () => {
        it('should replace ANEDEMA with ANODEMA', () => {
            const sql = 'INSERT INTO "TBL_ANC" ("ANEDEMA") VALUES (1);';
            const result = applyColumnFixes(sql);
            expect(result).toContain('ANODEMA');
            expect(result).not.toContain('ANEDEMA');
        });

        it('should replace DELIRESTOWEL with DELRESTOWEL', () => {
            const sql = 'INSERT INTO "TBL_DELIVERY" ("DELIRESTOWEL") VALUES (1);';
            const result = applyColumnFixes(sql);
            expect(result).toContain('DELRESTOWEL');
            expect(result).not.toContain('DELIRESTOWEL');
        });

        it('should replace RHCHIEFCOMPLAIN with RHCHEIFCOMPLAIN', () => {
            const sql = 'INSERT INTO "TBL_RH" ("RHCHIEFCOMPLAIN") VALUES (\'test\');';
            const result = applyColumnFixes(sql);
            expect(result).toContain('RHCHEIFCOMPLAIN');
            expect(result).not.toContain('RHCHIEFCOMPLAIN');
        });

        it('should handle multiple typos in same statement', () => {
            const sql = 'INSERT INTO "TBL_TEST" ("ANEDEMA", "DELIRESTOWEL", "RHCHIEFCOMPLAIN") VALUES (1, 2, 3);';
            const result = applyColumnFixes(sql);
            expect(result).toContain('ANODEMA');
            expect(result).toContain('DELRESTOWEL');
            expect(result).toContain('RHCHEIFCOMPLAIN');
        });

        it('should be case-insensitive', () => {
            const sql = 'INSERT INTO "TBL_ANC" ("anedema", "ANEDEMA", "AnEdEmA") VALUES (1, 2, 3);';
            const result = applyColumnFixes(sql);
            // All variations should be replaced
            expect(result.toUpperCase()).not.toContain('ANEDEMA');
            expect(result.toUpperCase()).toContain('ANODEMA');
        });
    });

    describe('transformStatement', () => {
        it('should transform service table INSERT with ID remapping', () => {
            const config: TransformConfig = {
                maxIds: { TBL_ANC: 100 },
                idMaps: {},
                nextIds: {},
                tableCounts: {},
            };

            const stmt: ParsedStatement = {
                type: 'insert',
                tableName: 'TBL_ANC',
                columns: ['ID', 'ANREGID'],
                values: ['50', "'REG001'"],
                raw: '',
                lineNumber: 1,
            };

            const warnings: string[] = [];
            const result = transformStatement(stmt, config, warnings);

            // Should have remapped ID
            expect(result).toContain('101'); // max + 1

            // Should have uppercase identifiers
            expect(result).toContain('TBL_ANC');
            expect(result).toContain('ANREGID');

            // Should use backticks
            expect(result).toContain('`');
            expect(result).not.toContain('"');

            // Should track table count
            expect(config.tableCounts['TBL_ANC']).toBe(1);
        });

        it('should transform TBL_REG with ID removal and INSERT IGNORE', () => {
            const config: TransformConfig = {
                maxIds: {},
                idMaps: {},
                nextIds: {},
                tableCounts: {},
            };

            const stmt: ParsedStatement = {
                type: 'insert',
                tableName: 'TBL_REG',
                columns: ['ID', 'REGID', 'REGNAME'],
                values: ['1', "'REG001'", "'John'"],
                raw: '',
                lineNumber: 1,
            };

            const warnings: string[] = [];
            const result = transformStatement(stmt, config, warnings);

            // Should use INSERT IGNORE
            expect(result).toContain('INSERT IGNORE');

            // Should not have ID column
            expect(result).not.toMatch(/`ID`/);

            // Should have other columns
            expect(result).toContain('REGID');
            expect(result).toContain('REGNAME');
        });

        it('should transform TBL_LAB with lab ID synchronization', () => {
            const config: TransformConfig = {
                maxIds: {},
                idMaps: {
                    TBL_ANC: {
                        '50': '101',
                    },
                },
                nextIds: {},
                tableCounts: {},
            };

            const stmt: ParsedStatement = {
                type: 'insert',
                tableName: 'TBL_LAB',
                columns: ['ID', 'LABSSOURCE', 'LABREGID'],
                values: ['50', "'an'", "'REG001'"],
                raw: '',
                lineNumber: 1,
            };

            const warnings: string[] = [];
            const result = transformStatement(stmt, config, warnings);

            // Should have synchronized lab ID
            expect(result).toContain('101');

            // Should not have old ID
            expect(result).not.toContain('50');
        });

        it('should apply column fixes during transformation', () => {
            const config: TransformConfig = {
                maxIds: { TBL_ANC: 0 },
                idMaps: {},
                nextIds: {},
                tableCounts: {},
            };

            const stmt: ParsedStatement = {
                type: 'insert',
                tableName: 'TBL_ANC',
                columns: ['ID', 'ANEDEMA'],
                values: ['1', '1'],
                raw: '',
                lineNumber: 1,
            };

            const warnings: string[] = [];
            const result = transformStatement(stmt, config, warnings);

            // Should have fixed column name
            expect(result).toContain('ANODEMA');
            expect(result).not.toContain('ANEDEMA');
        });

        it('should handle non-INSERT statements', () => {
            const config: TransformConfig = {
                maxIds: {},
                idMaps: {},
                nextIds: {},
                tableCounts: {},
            };

            const stmt: ParsedStatement = {
                type: 'other',
                raw: 'CREATE TABLE "test" ("id" INT);',
                lineNumber: 1,
            };

            const warnings: string[] = [];
            const result = transformStatement(stmt, config, warnings);

            // Should convert to uppercase and backticks
            expect(result).toContain('`TEST`');
            expect(result).toContain('`ID`');
            expect(result).not.toContain('"');
        });
    });
});
