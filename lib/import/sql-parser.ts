/**
 * SQL Parser Service
 * Parses SQL backup files and extracts INSERT statements
 */

import { ParsedStatement } from './types';

/**
 * Parses a single SQL INSERT statement
 * Extracts table name, columns, and values from INSERT INTO statements
 * 
 * @param line - SQL statement line to parse
 * @param lineNumber - Line number in source file
 * @returns ParsedStatement object or null if not a valid INSERT
 */
export function parseInsertStatement(
    line: string,
    lineNumber: number
): ParsedStatement | null {
    // Pattern: INSERT INTO "table" (columns) VALUES (values);
    const insertPattern = /INSERT\s+INTO\s+"([^"]+)"\s*\(([^)]+)\)\s+VALUES\s+\((.+)\);?\s*$/i;
    const match = line.match(insertPattern);

    if (!match) {
        return null;
    }

    const tableName = match[1];
    const columnsStr = match[2];
    const valuesStr = match[3];

    // Parse columns - split by comma and trim, remove quotes
    const columns = columnsStr
        .split(',')
        .map(col => col.trim().replace(/^["']|["']$/g, ''));

    // Parse values using specialized function to handle escaping
    const values = parseValues(valuesStr);

    return {
        type: 'insert',
        tableName,
        columns,
        values,
        raw: line,
        lineNumber,
    };
}

/**
 * Parses the VALUES portion of an INSERT statement
 * Handles escaped characters, quoted strings, and commas within strings
 * 
 * @param valuesStr - The values string from VALUES (...)
 * @returns Array of value strings
 */
export function parseValues(valuesStr: string): string[] {
    const values: string[] = [];
    let current = '';
    let inQuote = false;
    let quoteChar = '';
    let i = 0;

    while (i < valuesStr.length) {
        const char = valuesStr[i];

        if (!inQuote) {
            // Outside quotes
            if (char === '"' || char === "'") {
                // Start of quoted string
                inQuote = true;
                quoteChar = char;
                current += char;
                i++;
            } else if (char === ',') {
                // Comma outside quotes - end of value
                values.push(current.trim());
                current = '';
                i++;
            } else {
                // Regular character
                current += char;
                i++;
            }
        } else {
            // Inside quotes
            if (char === '\\' && i + 1 < valuesStr.length) {
                // Escape sequence - add both backslash and next character
                current += char;
                current += valuesStr[i + 1];
                i += 2;
            } else if (char === quoteChar) {
                // End of quoted string
                inQuote = false;
                quoteChar = '';
                current += char;
                i++;
            } else {
                // Regular character inside quotes
                current += char;
                i++;
            }
        }
    }

    // Add the last value
    if (current.trim()) {
        values.push(current.trim());
    }

    return values;
}

/**
 * Converts double quotes to backticks in SQL statement
 * Used for identifier quoting conversion
 * 
 * @param sql - SQL statement
 * @returns SQL with backticks instead of double quotes
 */
export function convertQuotesToBackticks(sql: string): string {
    return sql.replace(/"/g, '`');
}

/**
 * Processes a non-INSERT SQL statement
 * Converts double quotes to backticks for identifier quoting
 * 
 * @param line - SQL statement line
 * @param lineNumber - Line number in source file
 * @returns ParsedStatement object for non-INSERT statement
 */
export function parseOtherStatement(
    line: string,
    lineNumber: number
): ParsedStatement {
    // Convert double quotes to backticks for non-INSERT statements
    const converted = convertQuotesToBackticks(line);

    return {
        type: 'other',
        raw: converted,
        lineNumber,
    };
}

/**
 * Validates that an INSERT statement has matching column and value counts
 * 
 * @param stmt - Parsed INSERT statement
 * @returns true if counts match, false otherwise
 */
export function validateInsertStatement(stmt: ParsedStatement): boolean {
    if (stmt.type !== 'insert' || !stmt.columns || !stmt.values) {
        return false;
    }
    return stmt.columns.length === stmt.values.length;
}

/**
 * Main parsing function that processes a SQL line
 * Attempts to parse as INSERT, falls back to other statement type
 * Handles malformed INSERT statements by logging warning and passing through
 * 
 * @param line - SQL statement line
 * @param lineNumber - Line number in source file
 * @returns ParsedStatement object
 */
export function parseSqlLine(line: string, lineNumber: number): ParsedStatement {
    // Skip empty lines
    if (!line.trim()) {
        return parseOtherStatement(line, lineNumber);
    }

    // Try to parse as INSERT statement
    const insertStmt = parseInsertStatement(line, lineNumber);
    if (insertStmt) {
        // Validate column/value count match
        if (!validateInsertStatement(insertStmt)) {
            console.warn(
                `Warning: Column/value count mismatch at line ${lineNumber}. ` +
                `Columns: ${insertStmt.columns?.length}, Values: ${insertStmt.values?.length}. ` +
                `Passing through unchanged.`
            );
            // Return as 'other' type with quote conversion
            return parseOtherStatement(line, lineNumber);
        }
        return insertStmt;
    }

    // Not an INSERT, treat as other statement
    return parseOtherStatement(line, lineNumber);
}

/**
 * Generator function to stream parse SQL file
 * Processes file line-by-line for memory efficiency
 * 
 * @param lines - Array of SQL lines
 * @yields ParsedStatement objects
 */
export function* streamParseSql(lines: string[]): Generator<ParsedStatement> {
    let lineNumber = 0;
    for (const line of lines) {
        lineNumber++;
        yield parseSqlLine(line, lineNumber);
    }
}
