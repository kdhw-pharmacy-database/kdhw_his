/**
 * API Route Handler for SQL Backup Import
 * Handles file upload, validation, transformation, and execution
 */

import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/prisma/client';
import { ValidationResult } from '@/lib/import/types';
import { VALID_FILE_EXTENSION, MAX_FILE_SIZE } from '@/lib/import/constants';

/**
 * POST /api/import-backup
 * Handles SQL backup file upload and import
 */
export async function POST(request: NextRequest): Promise<NextResponse> {
    // Ensure we ALWAYS return JSON, never HTML
    try {
        // Extract file from multipart/form-data
        let formData;
        try {
            formData = await request.formData();
        } catch (error) {
            return NextResponse.json(
                {
                    success: false,
                    error: 'Failed to parse form data',
                    details: {
                        originalError: error instanceof Error ? error.message : String(error),
                    },
                },
                { status: 400 }
            );
        }

        const file = formData.get('file') as File | null;

        if (!file) {
            return NextResponse.json(
                {
                    success: false,
                    error: 'No file provided',
                },
                { status: 400 }
            );
        }

        // Validate file
        const validation = validateFile(file);
        if (!validation.valid) {
            return NextResponse.json(
                {
                    success: false,
                    error: validation.error || 'File validation failed',
                },
                { status: 400 }
            );
        }

        // Process the import
        const summary = await processImport(file);

        // Return success response
        return NextResponse.json({
            success: true,
            summary,
        });
    } catch (error) {
        console.error('Import error:', error);

        // Handle specific error types
        if (error instanceof Error) {
            // Database connection errors
            if (error.message.includes('database') || error.message.includes('connection')) {
                return NextResponse.json(
                    {
                        success: false,
                        error: 'Database unavailable',
                        details: {
                            originalError: error.message,
                        },
                    },
                    { status: 503 }
                );
            }

            // SQL syntax errors
            if (error.message.includes('syntax') || error.message.includes('SQL')) {
                return NextResponse.json(
                    {
                        success: false,
                        error: 'SQL syntax error in backup file',
                        details: {
                            originalError: error.message,
                        },
                    },
                    { status: 400 }
                );
            }

            // Constraint violations
            if (error.message.includes('constraint') || error.message.includes('unique')) {
                return NextResponse.json(
                    {
                        success: false,
                        error: 'Database constraint violation',
                        details: {
                            originalError: error.message,
                        },
                    },
                    { status: 409 }
                );
            }

            // Timeout errors
            if (error.message.includes('timeout') || error.message.includes('timed out')) {
                return NextResponse.json(
                    {
                        success: false,
                        error: 'Import timed out',
                        details: {
                            originalError: error.message,
                        },
                    },
                    { status: 504 }
                );
            }
        }

        // Generic error response - ensure we always return JSON
        return NextResponse.json(
            {
                success: false,
                error: error instanceof Error ? error.message : 'Import failed',
                details: {
                    originalError: error instanceof Error ? error.message : String(error),
                },
            },
            { status: 500 }
        );
    }
}

/**
 * Validates uploaded file
 * Checks file extension, size, and content
 */
function validateFile(file: File): ValidationResult {
    // Check if file exists
    if (!file) {
        return {
            valid: false,
            error: 'No file provided',
        };
    }

    // Validate file extension
    const fileName = file.name.toLowerCase();
    if (!fileName.endsWith(VALID_FILE_EXTENSION)) {
        return {
            valid: false,
            error: 'Only .sql files are allowed',
        };
    }

    // Check file size
    if (file.size > MAX_FILE_SIZE) {
        return {
            valid: false,
            error: 'File size exceeds maximum allowed',
        };
    }

    // Check if file is empty
    if (file.size === 0) {
        return {
            valid: false,
            error: 'File is empty',
        };
    }

    return {
        valid: true,
    };
}

/**
 * Splits a line by semicolons, but respects quoted strings
 * Semicolons inside quotes are not treated as statement terminators
 * 
 * @param line - SQL line to split
 * @returns Array of SQL statements
 */
function splitBySemicolonRespectingQuotes(line: string): string[] {
    const statements: string[] = [];
    let current = '';
    let inSingleQuote = false;
    let inDoubleQuote = false;
    let i = 0;

    while (i < line.length) {
        const char = line[i];

        // Handle escape sequences
        if (char === '\\' && i + 1 < line.length) {
            current += char + line[i + 1];
            i += 2;
            continue;
        }

        // Toggle quote states
        if (char === "'" && !inDoubleQuote) {
            inSingleQuote = !inSingleQuote;
            current += char;
            i++;
        } else if (char === '"' && !inSingleQuote) {
            inDoubleQuote = !inDoubleQuote;
            current += char;
            i++;
        }
        // Check for statement terminator (semicolon outside quotes)
        else if (char === ';' && !inSingleQuote && !inDoubleQuote) {
            current += char;
            statements.push(current);
            current = '';
            i++;
        }
        // Regular character
        else {
            current += char;
            i++;
        }
    }

    // Add any remaining content
    if (current.trim()) {
        statements.push(current);
    }

    return statements;
}

/**
 * Main orchestrator function that processes the SQL import
 * Coordinates parsing, transformation, and execution
 * 
 * @param file - Uploaded SQL file
 * @returns ImportSummary with execution results
 */
async function processImport(file: File): Promise<any> {
    const { streamParseSql } = await import('@/lib/import/sql-parser');
    const { fetchMaxIds, transformStatement } = await import('@/lib/import/sql-transformer');
    const { executeImport } = await import('@/lib/import/db-executor');

    try {
        // Read uploaded file
        let fileContent: string;
        try {
            fileContent = await file.text();
        } catch (error) {
            throw new Error(
                `Failed to read file: ${error instanceof Error ? error.message : String(error)}`
            );
        }

        // Validate file encoding
        if (!fileContent) {
            throw new Error('File encoding not supported or file is empty');
        }

        // Split by newlines first, then handle statements that might be on the same line
        // Some SQL dumps have multiple statements on one line separated by semicolons
        let lines = fileContent.split('\n');

        // Check if we need to split by semicolons
        // This happens when statements are concatenated on the same line
        // We need to be smart about this - only split on semicolons that are NOT inside quoted strings
        const needsSemicolonSplit = lines.some((line) => {
            // Quick check: if line has multiple semicolons, it might need splitting
            const semicolonCount = (line.match(/;/g) || []).length;
            return semicolonCount > 1;
        });

        if (needsSemicolonSplit) {
            const statements: string[] = [];
            for (const line of lines) {
                if (line.includes(';')) {
                    // Smart split: only split on semicolons outside of quoted strings
                    const parts = splitBySemicolonRespectingQuotes(line);
                    for (const part of parts) {
                        if (part.trim()) {
                            statements.push(part.trim());
                        }
                    }
                } else if (line.trim()) {
                    statements.push(line);
                }
            }
            lines = statements;
        }

        // Validate that file only contains INSERT statements and comments
        const validationWarnings: string[] = [];
        for (let i = 0; i < lines.length; i++) {
            const line = lines[i].trim();

            // Skip empty lines
            if (!line) continue;

            // Skip comments
            if (line.startsWith('--') || line.startsWith('/*') || line.startsWith('*')) continue;

            // Check if line starts with INSERT (case-insensitive)
            if (!line.match(/^INSERT\s+(?:IGNORE\s+)?INTO\s+/i)) {
                // This is not an INSERT statement - check what it is
                const commandMatch = line.match(/^(CREATE|DROP|DELETE|UPDATE|ALTER|TRUNCATE|SET|USE|GRANT|REVOKE)\s+/i);
                if (commandMatch) {
                    const command = commandMatch[1].toUpperCase();
                    validationWarnings.push(
                        `Warning: Non-INSERT command found at line ${i + 1}: ${command}. ` +
                        `Only INSERT statements are supported. This line will be skipped.`
                    );
                }
            }
        }

        // If there are validation warnings, throw an error
        if (validationWarnings.length > 0) {
            throw new Error(
                `SQL file validation failed:\n${validationWarnings.join('\n')}\n\n` +
                `Please ensure your SQL file only contains INSERT statements and comments.`
            );
        }

        // Parse SQL statements
        let parsedStatements;
        try {
            parsedStatements = Array.from(streamParseSql(lines));
        } catch (error) {
            throw new Error(
                `Failed to parse SQL: ${error instanceof Error ? error.message : String(error)}`
            );
        }

        // Fetch max IDs from database
        let maxIds;
        try {
            maxIds = await fetchMaxIds(prisma);
        } catch (error) {
            throw new Error(
                `Failed to fetch current IDs from database: ${error instanceof Error ? error.message : String(error)
                }`
            );
        }

        // Initialize transform configuration
        const config: any = {
            maxIds,
            idMaps: {},
            nextIds: {},
            tableCounts: {},
        };

        // Arrays to collect warnings and audit log
        const warnings: string[] = [];
        const auditLog: string[] = [];

        // Transform statements
        const transformedStatements: string[] = [];
        try {
            for (const stmt of parsedStatements) {
                const transformed = transformStatement(stmt, config, warnings, auditLog);
                if (transformed.trim()) {
                    transformedStatements.push(transformed);
                }
            }
        } catch (error) {
            throw new Error(
                `Failed to transform SQL: ${error instanceof Error ? error.message : String(error)}`
            );
        }

        // Execute import
        let summary;
        try {
            summary = await executeImport(transformedStatements, prisma, auditLog);
        } catch (error) {
            // Re-throw with more context
            throw new Error(
                `Failed to execute import: ${error instanceof Error ? error.message : String(error)}`
            );
        }

        // Add warnings from transformation to summary
        summary.warnings = [...warnings, ...summary.warnings];

        return summary;
    } catch (error) {
        // Re-throw to be handled by the main POST handler
        throw error;
    }
}
