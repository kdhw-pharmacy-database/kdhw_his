/**
 * Constants for SQL backup import system
 */

import { importConfig } from './config';

/**
 * Service table names that require ID remapping
 * These are the main tables that track patient services
 */
export const SERVICE_TABLES = [
    'TBL_ANC',
    'TBL_PNC',
    'TBL_DELIVERY',
    'TBL_FP',
    'TBL_RH',
    'TBL_GM',
    'TBL_MEDOPD',
    'TBL_SURGOPD',
    'TBL_IPD',
] as const;

/**
 * Type for service table names
 */
export type ServiceTable = (typeof SERVICE_TABLES)[number];

/**
 * Mapping from lab source codes to service table names
 * Used to synchronize lab record IDs with their source service records
 */
export const LAB_SOURCE_MAP: Record<string, string> = {
    an: 'TBL_ANC',
    pn: 'TBL_PNC',
    deli: 'TBL_DELIVERY',
    fp: 'TBL_FP',
    rh: 'TBL_RH',
    gm: 'TBL_GM',
    medopd: 'TBL_MEDOPD',
    surgopd: 'TBL_SURGOPD',
    ipd: 'TBL_IPD',
};

/**
 * Special table that requires ID removal
 */
export const SPECIAL_TABLE_REG = 'TBL_REG';

/**
 * Lab table name
 */
export const LAB_TABLE = 'TBL_LAB';

/**
 * Column name typo fixes
 * Maps incorrect column names to correct ones
 */
export const COLUMN_FIXES: Record<string, string> = {
    ANEDEMA: 'ANODEMA',
    DELIRESTOWEL: 'DELRESTOWEL',
    RHCHIEFCOMPLAIN: 'RHCHEIFCOMPLAIN',
};

/**
 * Maximum file size in bytes
 * Can be configured via IMPORT_MAX_FILE_SIZE environment variable
 * Default: 500MB
 */
export const MAX_FILE_SIZE = importConfig.maxFileSize;

/**
 * Batch size for executing SQL statements
 * Can be configured via IMPORT_BATCH_SIZE environment variable
 * Default: 100
 */
export const BATCH_SIZE = importConfig.batchSize;

/**
 * File size warning threshold in bytes
 * Can be configured via IMPORT_FILE_SIZE_WARNING environment variable
 * Default: 100MB
 */
export const FILE_SIZE_WARNING_THRESHOLD = importConfig.fileSizeWarningThreshold;

/**
 * Valid file extension for SQL backup files
 */
export const VALID_FILE_EXTENSION = '.sql';

/**
 * Maximum number of retry attempts for database operations
 * Can be configured via IMPORT_MAX_RETRIES environment variable
 * Default: 3
 */
export const MAX_RETRY_ATTEMPTS = importConfig.maxRetryAttempts;
