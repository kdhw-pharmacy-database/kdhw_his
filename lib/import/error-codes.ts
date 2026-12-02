/**
 * Error codes and messages for SQL backup import system
 * 
 * This module defines standardized error codes and messages
 * for consistent error handling across the import system.
 */

/**
 * Error codes for import operations
 */
export const ERROR_CODES = {
    /** File validation errors (400) */
    INVALID_FILE_TYPE: 'INVALID_FILE_TYPE',
    FILE_TOO_LARGE: 'FILE_TOO_LARGE',
    FILE_EMPTY: 'FILE_EMPTY',
    INVALID_ENCODING: 'INVALID_ENCODING',
    PARSE_FORM_DATA_FAILED: 'PARSE_FORM_DATA_FAILED',
    NO_FILE_PROVIDED: 'NO_FILE_PROVIDED',

    /** SQL parsing errors (400) */
    SQL_SYNTAX_ERROR: 'SQL_SYNTAX_ERROR',
    PARSE_FAILED: 'PARSE_FAILED',

    /** Database errors (500/503) */
    DATABASE_UNAVAILABLE: 'DATABASE_UNAVAILABLE',
    FETCH_MAX_IDS_FAILED: 'FETCH_MAX_IDS_FAILED',
    EXECUTION_FAILED: 'EXECUTION_FAILED',

    /** Constraint errors (409) */
    CONSTRAINT_VIOLATION: 'CONSTRAINT_VIOLATION',

    /** Timeout errors (504) */
    IMPORT_TIMEOUT: 'IMPORT_TIMEOUT',

    /** Generic errors (500) */
    UNKNOWN_ERROR: 'UNKNOWN_ERROR',
    TRANSFORMATION_FAILED: 'TRANSFORMATION_FAILED',
} as const;

/**
 * Type for error codes
 */
export type ErrorCode = (typeof ERROR_CODES)[keyof typeof ERROR_CODES];

/**
 * Error messages corresponding to error codes
 */
export const ERROR_MESSAGES: Record<ErrorCode, string> = {
    [ERROR_CODES.INVALID_FILE_TYPE]: 'Only .sql files are allowed',
    [ERROR_CODES.FILE_TOO_LARGE]: 'File size exceeds maximum allowed',
    [ERROR_CODES.FILE_EMPTY]: 'File is empty',
    [ERROR_CODES.INVALID_ENCODING]: 'File encoding not supported',
    [ERROR_CODES.PARSE_FORM_DATA_FAILED]: 'Failed to parse form data',
    [ERROR_CODES.NO_FILE_PROVIDED]: 'No file provided',
    [ERROR_CODES.SQL_SYNTAX_ERROR]: 'SQL syntax error in backup file',
    [ERROR_CODES.PARSE_FAILED]: 'Failed to parse SQL statements',
    [ERROR_CODES.DATABASE_UNAVAILABLE]: 'Database unavailable',
    [ERROR_CODES.FETCH_MAX_IDS_FAILED]: 'Failed to fetch current IDs from database',
    [ERROR_CODES.EXECUTION_FAILED]: 'Failed to execute import',
    [ERROR_CODES.CONSTRAINT_VIOLATION]: 'Database constraint violation',
    [ERROR_CODES.IMPORT_TIMEOUT]: 'Import timed out',
    [ERROR_CODES.UNKNOWN_ERROR]: 'An unknown error occurred',
    [ERROR_CODES.TRANSFORMATION_FAILED]: 'Failed to transform SQL statements',
};

/**
 * HTTP status codes for error responses
 */
export const ERROR_STATUS_CODES: Record<ErrorCode, number> = {
    [ERROR_CODES.INVALID_FILE_TYPE]: 400,
    [ERROR_CODES.FILE_TOO_LARGE]: 413,
    [ERROR_CODES.FILE_EMPTY]: 400,
    [ERROR_CODES.INVALID_ENCODING]: 400,
    [ERROR_CODES.PARSE_FORM_DATA_FAILED]: 400,
    [ERROR_CODES.NO_FILE_PROVIDED]: 400,
    [ERROR_CODES.SQL_SYNTAX_ERROR]: 400,
    [ERROR_CODES.PARSE_FAILED]: 400,
    [ERROR_CODES.DATABASE_UNAVAILABLE]: 503,
    [ERROR_CODES.FETCH_MAX_IDS_FAILED]: 500,
    [ERROR_CODES.EXECUTION_FAILED]: 500,
    [ERROR_CODES.CONSTRAINT_VIOLATION]: 409,
    [ERROR_CODES.IMPORT_TIMEOUT]: 504,
    [ERROR_CODES.UNKNOWN_ERROR]: 500,
    [ERROR_CODES.TRANSFORMATION_FAILED]: 500,
};

/**
 * Creates a standardized error response
 * 
 * @param code - Error code
 * @param details - Optional additional error details
 * @returns Error response object
 */
export function createErrorResponse(
    code: ErrorCode,
    details?: {
        lineNumber?: number;
        statement?: string;
        originalError?: string;
    }
) {
    return {
        success: false as const,
        error: ERROR_MESSAGES[code],
        code,
        details,
    };
}

/**
 * Gets HTTP status code for an error code
 * 
 * @param code - Error code
 * @returns HTTP status code
 */
export function getStatusCode(code: ErrorCode): number {
    return ERROR_STATUS_CODES[code];
}
