/**
 * Integration tests for SQL Backup Import System
 * Tests the full workflow: parse → transform → execute
 */

import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import { PrismaClient } from '@prisma/client';
import { readFileSync } from 'fs';
import { join } from 'path';
import { parseSqlLine } from './sql-parser';
import { fetchMaxIds, transformStatement } from './sql-transformer';
import { executeImport } from './db-executor';
import { TransformConfig } from './types';

// Create a test Prisma client
const prisma = new PrismaClient();

/**
 * Helper function to read fixture file
 */
function readFixture(filename: string): string {
    const fixturePath = join(__dirname, '__fixtures__', filename);
    return readFileSync(fixturePath, 'utf-8');
}

/**
 * Helper function to process a SQL backup file through the full workflow
 */
async function processBackupFile(sqlContent: string): Promise<{
    config: TransformConfig;
    transformedStatements: string[];
    warnings: string[];
    auditLog: string[];
}> {
    // Parse SQL lines
    const lines = sqlContent.split('\n');
    const parsedStatements = lines.map((line, index) => parseSqlLine(line, index + 1));

    // Fetch max IDs from database
    const maxIds = await fetchMaxIds(prisma);

    // Initialize transform config
    const config: TransformConfig = {
        maxIds,
        idMaps: {},
        nextIds: {},
        tableCounts: {},
    };

    // Transform statements
    const warnings: string[] = [];
    const auditLog: string[] = [];
    const transformedStatements = parsedStatements.map(stmt =>
        transformStatement(stmt, config, warnings, auditLog)
    );

    // Filter out empty statements and unsupported commands
    const nonEmptyStatements = transformedStatements.filter(s => {
        const trimmed = s.trim();
        if (trimmed.length === 0) return false;

        // Filter out commands not supported in prepared statements
        const upper = trimmed.toUpperCase();
        if (upper.startsWith('CREATE ')) return false;
        if (upper.startsWith('DROP ')) return false;
        if (upper.startsWith('ALTER ')) return false;
        if (upper.startsWith('SET ')) return false;
        if (upper.startsWith('USE ')) return false;
        if (upper.startsWith('--')) return false; // Comments

        return true;
    });

    return { config, transformedStatements: nonEmptyStatements, warnings, auditLog };
}

describe('SQL Backup Import - Integration Tests', () => {
    // Clean up test data before each test
    beforeEach(async () => {
        // Delete test data from tables that exist
        // Use deleteMany with Prisma models to avoid column name issues
        await prisma.anc.deleteMany({
            where: { anRegId: { startsWith: 'REG' } }
        });
        await prisma.pnc.deleteMany({
            where: { pnRegId: { startsWith: 'REG' } }
        });
        await prisma.delivery.deleteMany({
            where: { deliRegId: { startsWith: 'REG' } }
        });
        await prisma.rh.deleteMany({
            where: { rhRegId: { startsWith: 'REG' } }
        });
        await prisma.patient.deleteMany({
            where: { regId: { startsWith: 'REG' } }
        });
    });

    afterEach(async () => {
        // Clean up after tests
        await prisma.anc.deleteMany({
            where: { anRegId: { startsWith: 'REG' } }
        });
        await prisma.pnc.deleteMany({
            where: { pnRegId: { startsWith: 'REG' } }
        });
        await prisma.delivery.deleteMany({
            where: { deliRegId: { startsWith: 'REG' } }
        });
        await prisma.rh.deleteMany({
            where: { rhRegId: { startsWith: 'REG' } }
        });
        await prisma.patient.deleteMany({
            where: { regId: { startsWith: 'REG' } }
        });
    });

    describe('Full Import Workflow', () => {
        it('should successfully import sample backup file', async () => {
            // Read sample backup file
            const sqlContent = readFixture('sample-backup.sql');

            // Process through full workflow
            const { config, transformedStatements, warnings, auditLog } = await processBackupFile(sqlContent);

            // Execute import
            const summary = await executeImport(transformedStatements, prisma, auditLog);

            // Verify summary
            expect(summary.totalStatements).toBeGreaterThan(0);
            expect(summary.rowCounts).toBeDefined();
            expect(summary.duration).toBeGreaterThan(0);

            // Verify ID remapping occurred
            expect(config.idMaps['TBL_ANC']).toBeDefined();
            expect(Object.keys(config.idMaps['TBL_ANC']).length).toBeGreaterThan(0);

            // Verify data was inserted into database
            const ancCount = await prisma.anc.count({
                where: { anRegId: { startsWith: 'REG' } }
            });
            expect(ancCount).toBeGreaterThan(0);

            // Verify TBL_REG records were inserted (without ID column)
            const regCount = await prisma.patient.count({
                where: { regId: { startsWith: 'REG' } }
            });
            expect(regCount).toBeGreaterThan(0);
        });

        it('should handle edge cases correctly', async () => {
            // Read edge cases file
            const sqlContent = readFixture('edge-cases.sql');

            // Process through full workflow
            const { transformedStatements } = await processBackupFile(sqlContent);

            // Execute import (should succeed despite edge cases)
            const summary = await executeImport(transformedStatements, prisma);

            // Verify import completed
            expect(summary.totalStatements).toBeGreaterThan(0);

            // Verify some data was inserted
            const regCount = await prisma.patient.count({
                where: { regId: { startsWith: 'REG' } }
            });
            expect(regCount).toBeGreaterThan(0);
        });

        it('should rollback transaction on SQL error', async () => {
            // Read invalid SQL file
            const sqlContent = readFixture('invalid-sql.sql');

            // Process through workflow
            const { transformedStatements } = await processBackupFile(sqlContent);

            // Attempt to execute import - should fail
            await expect(executeImport(transformedStatements, prisma)).rejects.toThrow();

            // Verify no data was inserted (transaction rolled back)
            const regCount = await prisma.patient.count({
                where: { regId: 'REG200' }
            });
            expect(regCount).toBe(0);
        });
    });

    describe('ID Remapping', () => {
        it('should remap service table IDs starting from max+1', async () => {
            // Create a patient record first (required for foreign key)
            await prisma.patient.create({
                data: {
                    regId: 'EXISTING001',
                    regName: 'Existing Patient',
                    regDate: new Date('2024-01-01'),
                    regOrg: 'ORG001',
                    regVillage: 'VIL001',
                }
            });

            // Insert some existing data to establish max IDs
            const existingAnc = await prisma.anc.create({
                data: {
                    anRegId: 'EXISTING001',
                    anProvidedDate: new Date('2024-01-01'),
                }
            });

            const existingMaxId = existingAnc.id;

            // Process sample backup
            const sqlContent = readFixture('sample-backup.sql');
            const { config, transformedStatements } = await processBackupFile(sqlContent);

            // Execute import
            await executeImport(transformedStatements, prisma);

            // Verify new IDs start from max+1
            const newAncRecords = await prisma.anc.findMany({
                where: { anRegId: { startsWith: 'REG' } },
                orderBy: { id: 'asc' }
            });

            expect(newAncRecords.length).toBeGreaterThan(0);
            expect(newAncRecords[0].id).toBe(existingMaxId + 1);

            // Verify sequential ID assignment
            for (let i = 1; i < newAncRecords.length; i++) {
                expect(newAncRecords[i].id).toBe(newAncRecords[i - 1].id + 1);
            }
        });

        it('should maintain ID mappings correctly', async () => {
            // Process sample backup
            const sqlContent = readFixture('sample-backup.sql');
            const { config, transformedStatements } = await processBackupFile(sqlContent);

            // Execute import
            await executeImport(transformedStatements, prisma);

            // Verify ID mappings were created
            expect(config.idMaps['TBL_ANC']).toBeDefined();
            expect(Object.keys(config.idMaps['TBL_ANC']).length).toBeGreaterThan(0);

            // Verify that old IDs were mapped to new IDs
            const oldId = '1';
            expect(config.idMaps['TBL_ANC'][oldId]).toBeDefined();
            expect(parseInt(config.idMaps['TBL_ANC'][oldId])).toBeGreaterThan(0);
        });
    });

    describe('Column Name Fixes', () => {
        it('should fix ANEDEMA to ANODEMA', async () => {
            // Sample backup contains ANEDEMA which should be fixed to ANODEMA
            const sqlContent = readFixture('sample-backup.sql');
            const { transformedStatements } = await processBackupFile(sqlContent);

            // Check that transformed SQL contains ANODEMA, not ANEDEMA
            const ancStatements = transformedStatements.filter(s => s.includes('TBL_ANC'));
            const hasAnodema = ancStatements.some(s => s.toUpperCase().includes('ANODEMA'));
            const hasAnedema = ancStatements.some(s => s.toUpperCase().includes('ANEDEMA'));

            expect(hasAnodema).toBe(true);
            expect(hasAnedema).toBe(false);
        });

        it('should fix DELIRESTOWEL to DELRESTOWEL', async () => {
            const sqlContent = readFixture('sample-backup.sql');
            const { transformedStatements } = await processBackupFile(sqlContent);

            // Check that transformed SQL contains DELRESTOWEL, not DELIRESTOWEL
            const deliStatements = transformedStatements.filter(s => s.includes('TBL_DELIVERY'));
            const hasDelrestowel = deliStatements.some(s => s.toUpperCase().includes('DELRESTOWEL'));
            const hasDelirestowel = deliStatements.some(s => s.toUpperCase().includes('DELIRESTOWEL'));

            expect(hasDelrestowel).toBe(true);
            expect(hasDelirestowel).toBe(false);
        });

        it('should fix RHCHIEFCOMPLAIN to RHCHEIFCOMPLAIN', async () => {
            const sqlContent = readFixture('sample-backup.sql');
            const { transformedStatements } = await processBackupFile(sqlContent);

            // Check that transformed SQL contains RHCHEIFCOMPLAIN, not RHCHIEFCOMPLAIN
            const rhStatements = transformedStatements.filter(s => s.includes('TBL_RH'));
            const hasRhcheifcomplain = rhStatements.some(s => s.toUpperCase().includes('RHCHEIFCOMPLAIN'));
            const hasRhchiefcomplain = rhStatements.some(s => s.toUpperCase().includes('RHCHIEFCOMPLAIN'));

            expect(hasRhcheifcomplain).toBe(true);
            expect(hasRhchiefcomplain).toBe(false);
        });
    });

    describe('TBL_REG Special Handling', () => {
        it('should remove ID column from TBL_REG inserts', async () => {
            const sqlContent = readFixture('sample-backup.sql');
            const { transformedStatements } = await processBackupFile(sqlContent);

            // Find TBL_REG statements
            const regStatements = transformedStatements.filter(s => s.includes('TBL_REG'));

            // Verify they use INSERT IGNORE
            for (const stmt of regStatements) {
                if (stmt.includes('INSERT')) {
                    expect(stmt.toUpperCase()).toContain('INSERT IGNORE');
                }
            }

            // Verify ID column is not present in column list
            for (const stmt of regStatements) {
                if (stmt.includes('INSERT')) {
                    // Extract column list
                    const match = stmt.match(/\(([^)]+)\)\s+VALUES/i);
                    if (match) {
                        const columns = match[1];
                        expect(columns.toUpperCase()).not.toContain('`ID`');
                    }
                }
            }
        });
    });

    describe('Batch Processing', () => {
        it('should handle large batches correctly', async () => {
            // Read large batch file
            const sqlContent = readFixture('large-batch.sql');
            const { transformedStatements } = await processBackupFile(sqlContent);

            // Execute import
            const summary = await executeImport(transformedStatements, prisma);

            // Verify all statements were processed
            expect(summary.totalStatements).toBe(transformedStatements.length);

            // Verify data was inserted
            const ancCount = await prisma.anc.count({
                where: { anRegId: { startsWith: 'REG' } }
            });
            expect(ancCount).toBeGreaterThan(0);
        });
    });

    describe('Audit Logging', () => {
        it('should log ID remappings', async () => {
            const sqlContent = readFixture('sample-backup.sql');
            const { transformedStatements, auditLog } = await processBackupFile(sqlContent);

            // Execute import
            await executeImport(transformedStatements, prisma, auditLog);

            // Verify audit log contains ID remapping entries
            const remapEntries = auditLog.filter(entry => entry.includes('ID_REMAP'));
            expect(remapEntries.length).toBeGreaterThan(0);

            // Verify audit log contains import start/complete entries
            const startEntries = auditLog.filter(entry => entry.includes('IMPORT_START'));
            const completeEntries = auditLog.filter(entry => entry.includes('IMPORT_COMPLETE'));
            expect(startEntries.length).toBe(1);
            expect(completeEntries.length).toBe(1);
        });

        it('should log warnings for missing mappings', async () => {
            const sqlContent = readFixture('edge-cases.sql');
            const { warnings } = await processBackupFile(sqlContent);

            // Should have warnings for unknown lab sources or missing mappings
            expect(warnings.length).toBeGreaterThan(0);
        });
    });

    describe('Database State Verification', () => {
        it('should verify correct data after import', async () => {
            const sqlContent = readFixture('sample-backup.sql');
            const { transformedStatements } = await processBackupFile(sqlContent);

            // Execute import
            await executeImport(transformedStatements, prisma);

            // Verify specific records exist with correct data
            const reg001 = await prisma.patient.findUnique({
                where: { regId: 'REG001' }
            });
            expect(reg001).toBeDefined();
            expect(reg001?.regName).toBe('John Doe');

            const reg002 = await prisma.patient.findUnique({
                where: { regId: 'REG002' }
            });
            expect(reg002).toBeDefined();
            expect(reg002?.regName).toBe('Jane Smith');

            // Verify ANC records exist
            const ancRecords = await prisma.anc.findMany({
                where: { anRegId: 'REG001' }
            });
            expect(ancRecords.length).toBeGreaterThan(0);

            // Verify PNC records exist
            const pncRecords = await prisma.pnc.findMany({
                where: { pnRegId: 'REG002' }
            });
            expect(pncRecords.length).toBeGreaterThan(0);
        });
    });
});
