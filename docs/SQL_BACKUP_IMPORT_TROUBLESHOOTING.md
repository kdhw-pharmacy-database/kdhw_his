# SQL Backup Import - Troubleshooting Guide

## Common Issues and Solutions

### Issue: "SQL file validation failed: Non-INSERT command found"

**Symptoms:**

- Import fails with error message listing non-INSERT commands found in the file
- Error mentions specific line numbers and command types (DROP, DELETE, UPDATE, etc.)

**Cause:**
The SQL file contains commands other than INSERT statements. For safety, the system only allows INSERT statements.

**Solution:**

1. **Review your SQL file** - Check the lines mentioned in the error
2. **Remove non-INSERT commands** - Delete or comment out any DROP, DELETE, UPDATE, CREATE, ALTER, TRUNCATE, or other commands
3. **Keep only INSERT statements** - The file should only contain:
   - INSERT statements
   - Comments (lines starting with `--` or `/* */`)
   - Empty lines

**Example of what to remove:**

```sql
-- Remove these:
DROP TABLE IF EXISTS TBL_TEST;
DELETE FROM TBL_REG WHERE id = 999;
UPDATE TBL_REG SET regName = 'Test';
CREATE TABLE TBL_NEW (...);

-- Keep these:
-- This is a comment
INSERT INTO "TBL_REG" ("id", "regId") VALUES (1, 'REG001');
INSERT INTO "TBL_ANC" ("id", "anRegId") VALUES (1, 'REG001');
```

## Common Issues and Solutions

### Issue: "This command is not supported in the prepared statement protocol yet"

**Symptoms:**

- Import fails with error message: `Invalid prisma.$executeRawUnsafe() invocation: Raw query failed. Code: 1295. Message: This command is not supported in the prepared statement protocol yet`
- This typically occurs with SQL files that have multiple statements concatenated on the same line

**Cause:**
The SQL file has multiple INSERT statements on a single line without proper line breaks between them.

**Example problematic format:**

```sql
INSERT INTO "TBL_REG" ("id", "regId") VALUES (1, 'REG001');INSERT INTO "TBL_ANC" ("id", "anRegId") VALUES (1, 'REG001');INSERT INTO "TBL_PNC" ("id", "pnRegId") VALUES (1, 'REG001');
```

**Solution:**
The system now automatically detects and splits statements that are on the same line. This should work automatically. If you still encounter this error:

1. **Reformat your SQL file** to have one statement per line:

   ```sql
   INSERT INTO "TBL_REG" ("id", "regId") VALUES (1, 'REG001');
   INSERT INTO "TBL_ANC" ("id", "anRegId") VALUES (1, 'REG001');
   INSERT INTO "TBL_PNC" ("id", "pnRegId") VALUES (1, 'REG001');
   ```

2. **Use a text editor** to find and replace `;INSERT` with `;\nINSERT` to add line breaks

3. **Check for missing semicolons** - ensure each statement ends with a semicolon

### Issue: Foreign Key Constraint Violations

**Symptoms:**

- Import fails with error: `Cannot add or update a child row: a foreign key constraint fails`
- Error mentions specific tables like `TBL_ANC_ANREGID_fkey`

**Cause:**
The import is trying to insert records that reference other records that don't exist yet, or the order of statements is incorrect.

**Solution:**

1. **Check statement order** - Ensure parent records (like TBL_REG) are inserted before child records (like TBL_ANC)
2. **Verify referenced IDs exist** - Make sure all foreign key references point to valid records
3. **Check the backup file** - Ensure the backup includes all necessary parent records

**Prevention:**
When creating backup files, export tables in dependency order:

1. TBL_REG (registration/patient records)
2. Service tables (TBL_ANC, TBL_PNC, etc.)
3. TBL_LAB (lab records)

### Issue: Column Count Mismatch

**Symptoms:**

- Import fails with error: `Column count doesn't match value count at row 1`
- Warning messages about column/value count mismatch

**Cause:**
An INSERT statement has a different number of columns than values.

**Solution:**

1. **Review the SQL file** - Find the problematic INSERT statement
2. **Check for missing commas** - Ensure all values are properly separated
3. **Check for extra commas** - Remove trailing commas in column or value lists
4. **Verify column names** - Ensure all columns in the list are valid

**Example of incorrect statement:**

```sql
-- Missing a value
INSERT INTO "TBL_REG" ("id", "regId", "regName") VALUES (1, 'REG001');

-- Extra comma
INSERT INTO "TBL_REG" ("id", "regId",) VALUES (1, 'REG001');
```

### Issue: File Upload Fails

**Symptoms:**

- Upload doesn't start or fails immediately
- No error message or generic "Upload failed" message

**Possible Causes and Solutions:**

1. **File too large**

   - Check file size (default limit: 500MB)
   - Split large files into smaller chunks
   - Contact administrator to increase `IMPORT_MAX_FILE_SIZE`

2. **Network timeout**

   - Check internet connection
   - Try uploading during off-peak hours
   - Use a wired connection instead of WiFi

3. **Browser issues**

   - Clear browser cache
   - Try a different browser
   - Disable browser extensions that might interfere

4. **File permissions**
   - Ensure the file is not locked by another program
   - Check file permissions (should be readable)

### Issue: Import Takes Too Long

**Symptoms:**

- Import seems to hang or take hours
- Progress bar stops moving
- Eventually times out

**Possible Causes and Solutions:**

1. **Large file size**

   - Files over 100MB can take significant time
   - Consider splitting into smaller files
   - Import during off-peak hours

2. **Database performance**

   - Check database server load
   - Ensure adequate database resources
   - Contact administrator to optimize database

3. **Batch size too small**

   - Administrator can increase `IMPORT_BATCH_SIZE`
   - Default is 100, try 150-200 for better performance

4. **Timeout too short**
   - Administrator can increase `IMPORT_TIMEOUT`
   - Default is 30 minutes

### Issue: Partial Import / Data Missing

**Symptoms:**

- Import reports success but some data is missing
- Row counts don't match expectations

**Cause:**
This should not happen due to transaction safety, but if it does:

**Solution:**

1. **Check warnings** - Review the import summary for warnings
2. **Verify the backup file** - Ensure all expected data is in the file
3. **Check for INSERT IGNORE** - TBL_REG uses INSERT IGNORE, which skips duplicates
4. **Review audit logs** - Check for any issues during import

### Issue: Special Characters Display Incorrectly

**Symptoms:**

- Names or text with special characters appear garbled
- Non-English characters don't display correctly

**Cause:**
File encoding mismatch.

**Solution:**

1. **Convert file to UTF-8** - Use a text editor to save the file as UTF-8
2. **Check source encoding** - Ensure the backup was created with UTF-8 encoding
3. **Avoid special characters in identifiers** - Use only ASCII for table/column names

### Issue: Duplicate Key Errors

**Symptoms:**

- Import fails with "Duplicate entry" error
- Error mentions unique key constraint

**Cause:**
Trying to insert records with IDs that already exist.

**Solution:**
The system should automatically remap IDs. If this error occurs:

1. **Check if ID remapping is working** - Review the audit log
2. **Verify the backup file** - Ensure it doesn't have duplicate IDs within itself
3. **Clear test data** - If testing, clear the database before importing

### Issue: Permission Denied

**Symptoms:**

- Cannot access the import page
- Error message about insufficient permissions

**Cause:**
User account doesn't have import permissions.

**Solution:**

1. **Contact administrator** - Request import permissions
2. **Check user role** - Ensure you have administrator or appropriate role
3. **Re-login** - Sometimes permissions update after re-logging in

## Getting Help

If you encounter an issue not covered here:

1. **Check the error message** - Note the exact error text
2. **Review the audit log** - Look for detailed error information
3. **Check file format** - Ensure the SQL file is properly formatted
4. **Try a smaller file** - Test with a subset of data
5. **Contact support** - Provide:
   - Error message
   - File size
   - Number of statements
   - Any warnings from the import summary

## Preventive Measures

To avoid issues:

1. **Test with small files first** - Validate your backup format with a small sample
2. **Use proper export tools** - Generate backups using standard MySQL/MariaDB tools
3. **Validate before uploading** - Check the SQL file for obvious errors
4. **Keep backups** - Always have a database backup before importing
5. **Import during maintenance windows** - Schedule large imports during low-usage periods

## Technical Details

For developers troubleshooting issues:

- **Parser**: Handles INSERT statements with escaped characters and quoted strings
- **Transformer**: Applies ID remapping, lab synchronization, and schema fixes
- **Executor**: Uses Prisma transactions with automatic rollback on error
- **Batch Size**: Default 100 statements per batch (configurable)
- **Transaction Timeout**: Default 30 minutes (configurable)

See the [Configuration Guide](./SQL_BACKUP_IMPORT_CONFIG.md) for tuning options.
