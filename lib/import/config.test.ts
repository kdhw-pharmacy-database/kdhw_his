/**
 * Tests for configuration module
 */

import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import { loadConfig, validateConfig } from './config';

describe('Import Configuration', () => {
    const originalEnv = process.env;

    beforeEach(() => {
        // Reset environment before each test
        process.env = { ...originalEnv };
    });

    afterEach(() => {
        // Restore original environment
        process.env = originalEnv;
    });

    describe('loadConfig', () => {
        it('should load default configuration when no env vars are set', () => {
            const config = loadConfig();

            expect(config.maxFileSize).toBe(500 * 1024 * 1024); // 500MB
            expect(config.fileSizeWarningThreshold).toBe(100 * 1024 * 1024); // 100MB
            expect(config.batchSize).toBe(100);
            expect(config.maxRetryAttempts).toBe(3);
            expect(config.importTimeout).toBe(30 * 60 * 1000); // 30 minutes
            expect(config.enableAuditLogging).toBe(true);
        });

        it('should parse file size from environment variable', () => {
            process.env.IMPORT_MAX_FILE_SIZE = '1GB';
            const config = loadConfig();

            expect(config.maxFileSize).toBe(1024 * 1024 * 1024); // 1GB
        });

        it('should parse warning threshold from environment variable', () => {
            process.env.IMPORT_FILE_SIZE_WARNING = '50MB';
            const config = loadConfig();

            expect(config.fileSizeWarningThreshold).toBe(50 * 1024 * 1024); // 50MB
        });

        it('should parse batch size from environment variable', () => {
            process.env.IMPORT_BATCH_SIZE = '200';
            const config = loadConfig();

            expect(config.batchSize).toBe(200);
        });

        it('should parse max retries from environment variable', () => {
            process.env.IMPORT_MAX_RETRIES = '5';
            const config = loadConfig();

            expect(config.maxRetryAttempts).toBe(5);
        });

        it('should parse timeout from environment variable', () => {
            process.env.IMPORT_TIMEOUT = '1h';
            const config = loadConfig();

            expect(config.importTimeout).toBe(60 * 60 * 1000); // 1 hour
        });

        it('should parse boolean flags from environment variable', () => {
            process.env.IMPORT_ENABLE_AUDIT_LOG = 'false';
            process.env.IMPORT_ENABLE_VERBOSE_LOG = 'true';
            const config = loadConfig();

            expect(config.enableAuditLogging).toBe(false);
            expect(config.enableVerboseLogging).toBe(true);
        });

        it('should handle invalid batch size gracefully', () => {
            process.env.IMPORT_BATCH_SIZE = 'invalid';
            const config = loadConfig();

            // Should fall back to default
            expect(config.batchSize).toBe(100);
        });

        it('should handle invalid max retries gracefully', () => {
            process.env.IMPORT_MAX_RETRIES = 'invalid';
            const config = loadConfig();

            // Should fall back to default
            expect(config.maxRetryAttempts).toBe(3);
        });
    });

    describe('validateConfig', () => {
        it('should not throw for valid configuration', () => {
            const config = loadConfig();
            expect(() => validateConfig(config)).not.toThrow();
        });

        it('should validate without errors for default config', () => {
            const config = loadConfig();
            // Just ensure it doesn't throw
            validateConfig(config);
        });
    });
});
