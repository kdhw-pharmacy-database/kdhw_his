/**
 * Test for semicolon splitting with quoted strings
 */

import { describe, it, expect } from 'vitest';

// Copy of the function from the API route for testing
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

describe('Semicolon Splitting with Quoted Strings', () => {
    it('should split statements on semicolons outside quotes', () => {
        const line = 'INSERT INTO t1 VALUES (1);INSERT INTO t2 VALUES (2);';
        const result = splitBySemicolonRespectingQuotes(line);

        expect(result.length).toBe(2);
        expect(result[0]).toBe('INSERT INTO t1 VALUES (1);');
        expect(result[1]).toBe('INSERT INTO t2 VALUES (2);');
    });

    it('should NOT split on semicolons inside single quotes', () => {
        const line = "INSERT INTO t1 VALUES ('don;t split this');";
        const result = splitBySemicolonRespectingQuotes(line);

        expect(result.length).toBe(1);
        expect(result[0]).toBe("INSERT INTO t1 VALUES ('don;t split this');");
    });

    it('should NOT split on semicolons inside double quotes', () => {
        const line = 'INSERT INTO t1 VALUES ("don;t split this");';
        const result = splitBySemicolonRespectingQuotes(line);

        expect(result.length).toBe(1);
        expect(result[0]).toBe('INSERT INTO t1 VALUES ("don;t split this");');
    });

    it('should handle complex case with semicolons in quotes and between statements', () => {
        const line = "INSERT INTO t1 VALUES ('don;t');INSERT INTO t2 VALUES ('can;t');";
        const result = splitBySemicolonRespectingQuotes(line);

        expect(result.length).toBe(2);
        expect(result[0]).toBe("INSERT INTO t1 VALUES ('don;t');");
        expect(result[1]).toBe("INSERT INTO t2 VALUES ('can;t');");
    });

    it('should handle escaped quotes', () => {
        const line = "INSERT INTO t1 VALUES ('it\\'s ok;here');";
        const result = splitBySemicolonRespectingQuotes(line);

        expect(result.length).toBe(1);
        expect(result[0]).toBe("INSERT INTO t1 VALUES ('it\\'s ok;here');");
    });

    it('should handle the real-world problematic case', () => {
        const line = "INSERT INTO TBL_GM VALUES ('abdominal pain(+) Epi area pain (+) burning pain(+) acid reflet (+) feel and full and don;t want to eat anything');";
        const result = splitBySemicolonRespectingQuotes(line);

        expect(result.length).toBe(1);
        expect(result[0]).toContain("don;t");
    });
});
