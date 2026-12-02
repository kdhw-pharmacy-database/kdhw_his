/**
 * Core types and interfaces for SQL backup import system
 */

/**
 * Represents a parsed SQL statement from the backup file
 */
export interface ParsedStatement {
    /** Type of SQL statement */
    type: 'insert' | 'other';
    /** Table name for INSERT statements */
    tableName?: string;
    /** Column names for INSERT statements */
    columns?: string[];
    /** Values for INSERT statements */
    values?: string[];
    /** Raw SQL statement text */
    raw: string;
    /** Line number in the source file */
    lineNumber: number;
}

/**
 * Configuration for SQL transformation process
 */
export interface TransformConfig {
    /** Current maximum IDs from database per table */
    maxIds: Record<string, number>;
    /** Mapping of old IDs to new IDs per table */
    idMaps: Record<string, Record<string, string>>;
    /** Next available ID per table */
    nextIds: Record<string, number>;
    /** Row counts per table */
    tableCounts: Record<string, number>;
}

/**
 * Summary of import execution results
 */
export interface ImportSummary {
    /** Total number of SQL statements processed */
    totalStatements: number;
    /** Number of rows inserted per table */
    rowCounts: Record<string, number>;
    /** Warning messages generated during import */
    warnings: string[];
    /** Duration of import in milliseconds */
    duration: number;
    /** Timestamp when import completed */
    timestamp: Date;
}

/**
 * Result of file validation
 */
export interface ValidationResult {
    /** Whether validation passed */
    valid: boolean;
    /** Error message if validation failed */
    error?: string;
}

/**
 * Error response format for API
 */
export interface ErrorResponse {
    /** Always false for error responses */
    success: false;
    /** Error message */
    error: string;
    /** Additional error details */
    details?: {
        /** Line number where error occurred */
        lineNumber?: number;
        /** SQL statement that caused error */
        statement?: string;
        /** Original error message from database or parser */
        originalError?: string;
    };
}

/**
 * Success response format for API
 */
export interface SuccessResponse {
    /** Always true for success responses */
    success: true;
    /** Import summary with results */
    summary: ImportSummary;
}

/**
 * Union type for API responses
 */
export type ImportResponse = SuccessResponse | ErrorResponse;

/**
 * Upload state for UI component
 */
export interface UploadState {
    /** Selected file */
    file: File | null;
    /** Whether upload is in progress */
    uploading: boolean;
    /** Upload progress percentage (0-100) */
    progress: number;
    /** Current status of the import process */
    status: 'idle' | 'uploading' | 'processing' | 'complete' | 'error';
    /** Import results if successful */
    results: ImportSummary | null;
    /** Error message if failed */
    error: string | null;
}
