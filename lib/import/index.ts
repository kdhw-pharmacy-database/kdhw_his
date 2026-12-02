/**
 * SQL Backup Import System
 * 
 * This module provides functionality for importing SQL backup files
 * with automatic ID remapping, lab synchronization, and schema fixes.
 */

// Export all types
export type {
    ParsedStatement,
    TransformConfig,
    ImportSummary,
    ValidationResult,
    ErrorResponse,
    SuccessResponse,
    ImportResponse,
    UploadState,
} from './types';

// Export all constants
export {
    SERVICE_TABLES,
    LAB_SOURCE_MAP,
    SPECIAL_TABLE_REG,
    LAB_TABLE,
    COLUMN_FIXES,
    MAX_FILE_SIZE,
    BATCH_SIZE,
    FILE_SIZE_WARNING_THRESHOLD,
    VALID_FILE_EXTENSION,
    MAX_RETRY_ATTEMPTS,
} from './constants';

export type { ServiceTable } from './constants';

// Export error codes and utilities
export {
    ERROR_CODES,
    ERROR_MESSAGES,
    ERROR_STATUS_CODES,
    createErrorResponse,
    getStatusCode,
} from './error-codes';

export type { ErrorCode } from './error-codes';

// Export configuration
export {
    importConfig,
    loadConfig,
    validateConfig,
    logConfig,
} from './config';

export type { ImportConfig } from './config';
