/**
 * Test for line splitting logic
 */

import { describe, it, expect } from 'vitest';

describe('Line Splitting Logic', () => {
    it('should split statements on same line by semicolon', () => {
        const fileContent = 'INSERT INTO "TBL_REG" ("id") VALUES (1);INSERT INTO "TBL_ANC" ("id") VALUES (2);INSERT INTO "TBL_PNC" ("id") VALUES (3);';

        // Simulate the splitting logic from the API route
        let lines = fileContent.split('\n');

        // If we have very few lines but the content is large, it might be all on one line
        if (lines.length < 10 && fileContent.length > 1000) {
            const statements: string[] = [];
            for (const line of lines) {
                if (line.includes(';')) {
                    const parts = line.split(';');
                    for (let i = 0; i < parts.length - 1; i++) {
                        if (parts[i].trim()) {
                            statements.push(parts[i].trim() + ';');
                        }
                    }
                    if (parts[parts.length - 1].trim()) {
                        statements.push(parts[parts.length - 1].trim());
                    }
                } else {
                    statements.push(line);
                }
            }
            lines = statements;
        }

        // For this short example, it won't trigger the split
        // But let's test the logic directly
        const statements: string[] = [];
        for (const line of [fileContent]) {
            if (line.includes(';')) {
                const parts = line.split(';');
                for (let i = 0; i < parts.length - 1; i++) {
                    if (parts[i].trim()) {
                        statements.push(parts[i].trim() + ';');
                    }
                }
                if (parts[parts.length - 1].trim()) {
                    statements.push(parts[parts.length - 1].trim());
                }
            } else {
                statements.push(line);
            }
        }

        expect(statements.length).toBe(3);
        expect(statements[0]).toContain('TBL_REG');
        expect(statements[1]).toContain('TBL_ANC');
        expect(statements[2]).toContain('TBL_PNC');
    });

    it('should handle statements with newlines normally', () => {
        const fileContent = 'INSERT INTO "TBL_REG" ("id") VALUES (1);\nINSERT INTO "TBL_ANC" ("id") VALUES (2);\nINSERT INTO "TBL_PNC" ("id") VALUES (3);';

        const lines = fileContent.split('\n');

        expect(lines.length).toBe(3);
        expect(lines[0]).toContain('TBL_REG');
        expect(lines[1]).toContain('TBL_ANC');
        expect(lines[2]).toContain('TBL_PNC');
    });
});
