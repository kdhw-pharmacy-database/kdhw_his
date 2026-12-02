# SQL Backup Import - User Guide

## Overview

The SQL Backup Import feature allows system administrators to upload and import SQL backup files directly through the web interface. The system automatically handles ID conflicts, synchronizes lab records with service records, and fixes known schema inconsistencies.

## Accessing the Import Feature

1. Log in to the application as a system administrator
2. Navigate to the **Import** page from the main menu
3. You will see the file upload interface

## File Requirements

### Supported File Format

- **File Extension**: `.sql` (case-insensitive)
- **File Type**: SQL dump files containing INSERT statements
- **Maximum File Size**: 500 MB
- **Encoding**: UTF-8 or ASCII

### File Structure

Your SQL backup file should contain:

- INSERT statements for database tables
- Optional CREATE TABLE, DROP TABLE, or other DDL statements (these will be passed through)
- Comments (these will be preserved)

Example valid INSERT statement:

```sql
INSERT INTO "TBL_ANC" ("ID", "REGID", "ANDATE", "ANPLACE") VALUES (1, 'REG001', '2024-01-15', 'Clinic A');
```

## Uploading a Backup File

### Step 1: Select File

1. Click the **"Choose File"** button or drag and drop your `.sql` file into the upload area
2. The system will validate the file extension
3. If the file is larger than 100 MB, you'll see a warning about potential processing time

### Step 2: Upload and Process

1. Click the **"Upload and Import"** button
2. A progress bar will show the upload status
3. Once uploaded, the system will:
   - Parse the SQL statements
   - Fetch current maximum IDs from the database
   - Transform statements to resolve conflicts
   - Execute the import in a database transaction

### Step 3: Review Results

After the import completes, you'll see:

- **Success Message**: Confirmation that the import completed
- **Row Counts**: Number of rows inserted per table
- **Warnings**: Any issues encountered (e.g., missing ID mappings)
- **Duration**: Time taken to complete the import

## What the System Does Automatically

### 1. ID Remapping

The system automatically remaps IDs for service tables to avoid conflicts with existing records:

- **Service Tables**: TBL_ANC, TBL_PNC, TBL_DELIVERY, TBL_FP, TBL_RH, TBL_GM, TBL_MEDOPD, TBL_SURGOPD, TBL_IPD
- **Process**: Assigns new sequential IDs starting from the current maximum ID + 1
- **Tracking**: Maintains mappings between old and new IDs

### 2. Lab Record Synchronization

Lab records (TBL_LAB) are automatically synchronized with their source service records:

- Extracts the `LABSSOURCE` column value
- Maps the source code to the corresponding service table:
  - `an` → TBL_ANC
  - `pn` → TBL_PNC
  - `deli` → TBL_DELIVERY
  - `fp` → TBL_FP
  - `rh` → TBL_RH
  - `gm` → TBL_GM
  - `medopd` → TBL_MEDOPD
  - `surgopd` → TBL_SURGOPD
  - `ipd` → TBL_IPD
- Replaces the lab ID with the new service record ID

### 3. Schema Fixes

The system automatically corrects known column name typos:

- `ANEDEMA` → `ANODEMA`
- `DELIRESTOWEL` → `DELRESTOWEL`
- `RHCHIEFCOMPLAIN` → `RHCHEIFCOMPLAIN`

### 4. Special Table Handling

**TBL_REG (Registration Table)**:

- ID column is automatically removed
- Uses `INSERT IGNORE` to skip duplicate registrations

### 5. Identifier Conversion

- All quoted identifiers are converted to uppercase
- Double quotes are replaced with backticks (MySQL convention)

## Error Messages and Troubleshooting

### File Validation Errors

| Error Message                       | Cause                            | Solution                                              |
| ----------------------------------- | -------------------------------- | ----------------------------------------------------- |
| "Only .sql files are allowed"       | File doesn't have .sql extension | Rename your file to have a .sql extension             |
| "File size exceeds maximum allowed" | File is larger than 500 MB       | Split the file into smaller chunks or contact support |
| "File is empty"                     | File has no content              | Check that the file contains SQL statements           |
| "No file provided"                  | No file was selected             | Select a file before clicking upload                  |

### Upload Errors

| Error Message               | Cause                    | Solution                                       |
| --------------------------- | ------------------------ | ---------------------------------------------- |
| "Failed to parse form data" | Network or browser issue | Try uploading again or use a different browser |
| "Upload failed"             | Network interruption     | Check your internet connection and try again   |

### SQL Parsing Errors

| Error Message                     | Cause                      | Solution                             |
| --------------------------------- | -------------------------- | ------------------------------------ |
| "SQL syntax error in backup file" | Invalid SQL syntax         | Check the SQL file for syntax errors |
| "File encoding not supported"     | File is not UTF-8 or ASCII | Convert the file to UTF-8 encoding   |

### Database Errors

| Error Message                   | Cause                              | Solution                                        |
| ------------------------------- | ---------------------------------- | ----------------------------------------------- |
| "Database unavailable"          | Database connection failed         | Check database connection or contact support    |
| "Database constraint violation" | Data violates database constraints | Review the data for constraint violations       |
| "Import timed out"              | Import took too long               | Try importing a smaller file or contact support |

### Warnings (Non-Fatal)

Warnings don't stop the import but indicate potential issues:

| Warning Message                          | Meaning                                                 | Action                                              |
| ---------------------------------------- | ------------------------------------------------------- | --------------------------------------------------- |
| "Column/value count mismatch at line X"  | INSERT has different number of columns and values       | Statement is passed through unchanged; verify data  |
| "No ID mapping found for [TABLE] ID [X]" | Lab record references a service ID that wasn't remapped | Lab ID kept as original; may need manual correction |
| "Unknown LABSSOURCE value '[X]'"         | Lab record has unrecognized source code                 | Lab ID kept as original; verify LABSSOURCE value    |

## Transaction Safety

The import process uses database transactions to ensure data integrity:

- **All or Nothing**: Either all statements succeed, or none are applied
- **Automatic Rollback**: If any statement fails, all changes are rolled back
- **No Partial Imports**: You won't have incomplete data in the database

## Performance Considerations

### Large Files

- Files over 100 MB may take several minutes to process
- The system processes files line-by-line to handle large files efficiently
- Statements are executed in batches of 100 for optimal performance

### Recommended Practices

1. **Test with Small Files First**: Try a small subset of your data before importing large files
2. **Import During Off-Hours**: Large imports may impact database performance
3. **Monitor Progress**: Watch the progress bar and don't close the browser window
4. **Review Warnings**: Check warnings after import to identify any issues

## Audit Logging

All imports are logged with:

- Timestamp of import
- User who performed the import
- All ID remappings
- Warnings and errors
- Duration and row counts

Audit logs can be accessed by administrators for troubleshooting and compliance.

## Best Practices

1. **Backup Before Import**: Always have a database backup before importing
2. **Validate Data**: Review the backup file for obvious errors before uploading
3. **Check Results**: Review the import summary and warnings after completion
4. **Test First**: Use a test environment for large or critical imports
5. **Document Changes**: Keep records of what was imported and when

## Frequently Asked Questions

### Q: Can I import the same file multiple times?

A: Yes, but be aware that:

- Service table records will get new IDs each time
- TBL_REG uses INSERT IGNORE, so duplicates will be skipped
- Other tables may create duplicate records

### Q: What happens if the import fails halfway through?

A: The entire import is rolled back automatically. No partial data will be in the database.

### Q: Can I cancel an import in progress?

A: Once the upload completes and processing begins, the import cannot be cancelled. The transaction will either complete or rollback on error.

### Q: How do I know if the import was successful?

A: You'll see a success message with row counts per table. Check the warnings section for any issues.

### Q: What if I get a constraint violation error?

A: This means the data violates database rules (e.g., duplicate unique keys, foreign key violations). Review the data and fix the violations before re-importing.

### Q: Can I import files from different database systems?

A: The system is designed for MySQL/MariaDB SQL dumps. Files from other database systems may need conversion.

## Support

If you encounter issues not covered in this guide:

1. Check the error message and consult the troubleshooting section
2. Review the audit logs for detailed error information
3. Contact your system administrator or support team
4. Provide the error message, file size, and any warnings when requesting help

## Technical Details

For developers and advanced users:

- **Parser**: Custom SQL parser handles INSERT statements with escaped characters
- **Transformer**: Applies ID remapping, lab synchronization, and schema fixes
- **Executor**: Uses Prisma with raw SQL execution in transactions
- **Batch Size**: 100 statements per batch
- **Retry Logic**: Up to 3 retries for deadlock errors

For more technical information, see the design document in `.kiro/specs/sql-backup-import/design.md`.
