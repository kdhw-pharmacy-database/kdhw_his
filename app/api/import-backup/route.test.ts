/**
 * Property-based tests for API Route Handler
 * Uses fast-check for property-based testing
 */

import { describe, it, expect } from 'vitest';
import * as fc from 'fast-check';
import { validateFile } from './route';
import { MAX_FILE_SIZE } from '@/lib/import/constants';

/**
 * Helper to create a mock File object
 */
function createMockFile(name: string, size: number): File {
    const blob = new Blob(['x'.repeat(size)], { type: 'text/plain' });
    return new File([blob], name, { type: 'text/plain' });
}

describe('API Route Handler - Property-Based Tests', () => {
    // Feature: sql-backup-import, Property 1: File extension validation
    // Validates: Requirements 1.2, 1.5
    describe('Property 1: File extension validation', () => {
        it('should accept files with .sql extension (case-insensitive)', () => {
            fc.assert(
                fc.property(
                    // Generate random filename with .sql extension (various cases)
                    fc.string({ minLength: 1, maxLength: 50 }).chain(basename =>
                        fc.oneof(
                            fc.constant(`${basename}.sql`),
                            fc.constant(`${basename}.SQL`),
                            fc.constant(`${basename}.Sql`),
                            fc.constant(`${basename}.sQl`)
                        )
                    ),
                    // Generate valid file size (1 byte to 10MB for faster tests)
                    fc.integer({ min: 1, max: 10 * 1024 * 1024 }),
                    (filename, size) => {
                        const file = createMockFile(filename, size);
                        const result = validateFile(file);

                        // Should be valid
                        expect(result.valid).toBe(true);
                        expect(result.error).toBeUndefined();
                    }
                ),
                { numRuns: 100 }
            );
        });

        it('should reject files without .sql extension', () => {
            fc.assert(
                fc.property(
                    // Generate random filename with non-.sql extension
                    fc.string({ minLength: 1, maxLength: 50 }).chain(basename =>
                        fc.oneof(
                            fc.constant(`${basename}.txt`),
                            fc.constant(`${basename}.csv`),
                            fc.constant(`${basename}.json`),
                            fc.constant(`${basename}.xml`),
                            fc.constant(`${basename}.db`),
                            fc.constant(`${basename}`), // No extension
                            fc.constant(`${basename}.`), // Just dot
                            fc.constant(`${basename}.sqla`), // Almost .sql
                            fc.constant(`${basename}.sql.txt`) // .sql but not at end
                        )
                    ),
                    // Generate valid file size (1 byte to 10MB for faster tests)
                    fc.integer({ min: 1, max: 10 * 1024 * 1024 }),
                    (filename, size) => {
                        const file = createMockFile(filename, size);
                        const result = validateFile(file);

                        // Should be invalid
                        expect(result.valid).toBe(false);
                        expect(result.error).toBe('Only .sql files are allowed');
                    }
                ),
                { numRuns: 100 }
            );
        });
    });
});

describe('API Route Handler - Unit Tests', () => {
    describe('validateFile', () => {
        it('should accept valid .sql file', () => {
            const file = createMockFile('backup.sql', 1000);
            const result = validateFile(file);
            expect(result.valid).toBe(true);
        });

        it('should reject file with wrong extension', () => {
            const file = createMockFile('backup.txt', 1000);
            const result = validateFile(file);
            expect(result.valid).toBe(false);
            expect(result.error).toBe('Only .sql files are allowed');
        });

        it('should reject file that is too large', () => {
            const file = createMockFile('backup.sql', MAX_FILE_SIZE + 1);
            const result = validateFile(file);
            expect(result.valid).toBe(false);
            expect(result.error).toBe('File size exceeds maximum allowed');
        });

        it('should reject empty file', () => {
            const file = createMockFile('backup.sql', 0);
            const result = validateFile(file);
            expect(result.valid).toBe(false);
            expect(result.error).toBe('File is empty');
        });

        it('should accept .sql file with uppercase extension', () => {
            const file = createMockFile('backup.SQL', 1000);
            const result = validateFile(file);
            expect(result.valid).toBe(true);
        });

        it('should accept .sql file with mixed case extension', () => {
            const file = createMockFile('backup.Sql', 1000);
            const result = validateFile(file);
            expect(result.valid).toBe(true);
        });
    });

    describe('Error Handling', () => {
        it('should handle invalid file type error', () => {
            const file = createMockFile('backup.txt', 1000);
            const result = validateFile(file);

            expect(result.valid).toBe(false);
            expect(result.error).toBe('Only .sql files are allowed');
        });

        it('should handle file too large error', () => {
            const file = createMockFile('backup.sql', MAX_FILE_SIZE + 1000);
            const result = validateFile(file);

            expect(result.valid).toBe(false);
            expect(result.error).toBe('File size exceeds maximum allowed');
        });

        it('should handle empty file error', () => {
            const file = createMockFile('backup.sql', 0);
            const result = validateFile(file);

            expect(result.valid).toBe(false);
            expect(result.error).toBe('File is empty');
        });

        it('should handle file with no extension', () => {
            const file = createMockFile('backup', 1000);
            const result = validateFile(file);

            expect(result.valid).toBe(false);
            expect(result.error).toBe('Only .sql files are allowed');
        });

        it('should handle file with similar but wrong extension', () => {
            const file = createMockFile('backup.sqla', 1000);
            const result = validateFile(file);

            expect(result.valid).toBe(false);
            expect(result.error).toBe('Only .sql files are allowed');
        });

        it('should handle file with .sql not at the end', () => {
            const file = createMockFile('backup.sql.txt', 1000);
            const result = validateFile(file);

            expect(result.valid).toBe(false);
            expect(result.error).toBe('Only .sql files are allowed');
        });
    });
});
