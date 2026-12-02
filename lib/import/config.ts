/**
 * Configuration for SQL Backup Import System
 * 
 * This module provides configuration values that can be customized
 * through environment variables. All values have sensible defaults.
 */

/**
 * Import configuration interface
 */
export interface ImportConfig {
    /** Maximum file size in bytes (default: 500MB) */
    maxFileSize: number;

    /** File size warning threshold in bytes (default: 100MB) */
    fileSizeWarningThreshold: number;

    /** Number of SQL statements to execute per batch (default: 100) */
    batchSize: number;

    /** Maximum number of retry attempts for database operations (default: 3) */
    maxRetryAttempts: number;

    /** Import timeout in milliseconds (default: 30 minutes) */
    importTimeout: number;

    /** Whether to enable detailed audit logging (default: true) */
    enableAuditLogging: boolean;

    /** Whether to enable verbose console logging (default: false in production) */
    enableVerboseLogging: boolean;
}

/**
 * Default configuration values
 */
const DEFAULT_CONFIG: ImportConfig = {
    maxFileSize: 500 * 1024 * 1024, // 500 MB
    fileSizeWarningThreshold: 100 * 1024 * 1024, // 100 MB
    batchSize: 100,
    maxRetryAttempts: 3,
    importTimeout: 30 * 60 * 1000, // 30 minutes
    enableAuditLogging: true,
    enableVerboseLogging: false,
};

/**
 * Parses a size string (e.g., "500MB", "1GB") to bytes
 * 
 * @param sizeStr - Size string with unit (KB, MB, GB)
 * @returns Size in bytes
 */
function parseSizeString(sizeStr: string): number {
    const match = sizeStr.match(/^(\d+(?:\.\d+)?)\s*(KB|MB|GB)$/i);
    if (!match) {
        throw new Error(`Invalid size format: ${sizeStr}. Use format like "500MB" or "1GB"`);
    }

    const value = parseFloat(match[1]);
    const unit = match[2].toUpperCase();

    const multipliers: Record<string, number> = {
        KB: 1024,
        MB: 1024 * 1024,
        GB: 1024 * 1024 * 1024,
    };

    return value * multipliers[unit];
}

/**
 * Parses a time string (e.g., "30m", "1h") to milliseconds
 * 
 * @param timeStr - Time string with unit (s, m, h)
 * @returns Time in milliseconds
 */
function parseTimeString(timeStr: string): number {
    const match = timeStr.match(/^(\d+(?:\.\d+)?)\s*(s|m|h)$/i);
    if (!match) {
        throw new Error(`Invalid time format: ${timeStr}. Use format like "30m" or "1h"`);
    }

    const value = parseFloat(match[1]);
    const unit = match[2].toLowerCase();

    const multipliers: Record<string, number> = {
        s: 1000,
        m: 60 * 1000,
        h: 60 * 60 * 1000,
    };

    return value * multipliers[unit];
}

/**
 * Loads configuration from environment variables with fallback to defaults
 * 
 * Environment variables:
 * - IMPORT_MAX_FILE_SIZE: Maximum file size (e.g., "500MB", "1GB")
 * - IMPORT_FILE_SIZE_WARNING: Warning threshold (e.g., "100MB")
 * - IMPORT_BATCH_SIZE: Number of statements per batch (e.g., "100")
 * - IMPORT_MAX_RETRIES: Maximum retry attempts (e.g., "3")
 * - IMPORT_TIMEOUT: Import timeout (e.g., "30m", "1h")
 * - IMPORT_ENABLE_AUDIT_LOG: Enable audit logging ("true" or "false")
 * - IMPORT_ENABLE_VERBOSE_LOG: Enable verbose logging ("true" or "false")
 * 
 * @returns ImportConfig object with values from environment or defaults
 */
export function loadConfig(): ImportConfig {
    const config: ImportConfig = { ...DEFAULT_CONFIG };

    try {
        // Max file size
        if (process.env.IMPORT_MAX_FILE_SIZE) {
            config.maxFileSize = parseSizeString(process.env.IMPORT_MAX_FILE_SIZE);
        }

        // File size warning threshold
        if (process.env.IMPORT_FILE_SIZE_WARNING) {
            config.fileSizeWarningThreshold = parseSizeString(process.env.IMPORT_FILE_SIZE_WARNING);
        }

        // Batch size
        if (process.env.IMPORT_BATCH_SIZE) {
            const batchSize = parseInt(process.env.IMPORT_BATCH_SIZE, 10);
            if (isNaN(batchSize) || batchSize < 1) {
                console.warn(`Invalid IMPORT_BATCH_SIZE: ${process.env.IMPORT_BATCH_SIZE}. Using default: ${DEFAULT_CONFIG.batchSize}`);
            } else {
                config.batchSize = batchSize;
            }
        }

        // Max retry attempts
        if (process.env.IMPORT_MAX_RETRIES) {
            const maxRetries = parseInt(process.env.IMPORT_MAX_RETRIES, 10);
            if (isNaN(maxRetries) || maxRetries < 0) {
                console.warn(`Invalid IMPORT_MAX_RETRIES: ${process.env.IMPORT_MAX_RETRIES}. Using default: ${DEFAULT_CONFIG.maxRetryAttempts}`);
            } else {
                config.maxRetryAttempts = maxRetries;
            }
        }

        // Import timeout
        if (process.env.IMPORT_TIMEOUT) {
            config.importTimeout = parseTimeString(process.env.IMPORT_TIMEOUT);
        }

        // Enable audit logging
        if (process.env.IMPORT_ENABLE_AUDIT_LOG) {
            config.enableAuditLogging = process.env.IMPORT_ENABLE_AUDIT_LOG.toLowerCase() === 'true';
        }

        // Enable verbose logging
        if (process.env.IMPORT_ENABLE_VERBOSE_LOG) {
            config.enableVerboseLogging = process.env.IMPORT_ENABLE_VERBOSE_LOG.toLowerCase() === 'true';
        } else if (process.env.NODE_ENV === 'development') {
            // Enable verbose logging by default in development
            config.enableVerboseLogging = true;
        }
    } catch (error) {
        console.error('Error loading import configuration:', error);
        console.warn('Using default configuration values');
    }

    return config;
}

/**
 * Global configuration instance
 * Loaded once when the module is imported
 */
export const importConfig = loadConfig();

/**
 * Validates the current configuration
 * Logs warnings for potentially problematic values
 */
export function validateConfig(config: ImportConfig = importConfig): void {
    const warnings: string[] = [];

    // Check if max file size is reasonable
    if (config.maxFileSize > 1024 * 1024 * 1024) {
        warnings.push(`Max file size is very large (${Math.round(config.maxFileSize / (1024 * 1024 * 1024))}GB). This may cause memory issues.`);
    }

    // Check if batch size is reasonable
    if (config.batchSize < 10) {
        warnings.push(`Batch size is very small (${config.batchSize}). This may impact performance.`);
    }
    if (config.batchSize > 1000) {
        warnings.push(`Batch size is very large (${config.batchSize}). This may cause transaction timeouts.`);
    }

    // Check if warning threshold is less than max size
    if (config.fileSizeWarningThreshold >= config.maxFileSize) {
        warnings.push(`File size warning threshold (${config.fileSizeWarningThreshold}) should be less than max file size (${config.maxFileSize}).`);
    }

    // Check if timeout is reasonable
    if (config.importTimeout < 60 * 1000) {
        warnings.push(`Import timeout is very short (${config.importTimeout}ms). Large imports may fail.`);
    }

    // Log warnings
    if (warnings.length > 0) {
        console.warn('Import configuration warnings:');
        warnings.forEach(warning => console.warn(`  - ${warning}`));
    }
}

/**
 * Logs the current configuration (useful for debugging)
 */
export function logConfig(config: ImportConfig = importConfig): void {
    //console.log('SQL Backup Import Configuration:');
    //console.log(`  Max File Size: ${Math.round(config.maxFileSize / (1024 * 1024))}MB`);
    //console.log(`  Warning Threshold: ${Math.round(config.fileSizeWarningThreshold / (1024 * 1024))}MB`);
    //console.log(`  Batch Size: ${config.batchSize}`);
    //console.log(`  Max Retry Attempts: ${config.maxRetryAttempts}`);
    //console.log(`  Import Timeout: ${Math.round(config.importTimeout / 1000)}s`);
    //console.log(`  Audit Logging: ${config.enableAuditLogging ? 'enabled' : 'disabled'}`);
    //console.log(`  Verbose Logging: ${config.enableVerboseLogging ? 'enabled' : 'disabled'}`);
}

// Validate configuration on load (only in development or if verbose logging is enabled)
if (importConfig.enableVerboseLogging) {
    logConfig();
    validateConfig();
} else if (process.env.NODE_ENV === 'development') {
    validateConfig();
}
