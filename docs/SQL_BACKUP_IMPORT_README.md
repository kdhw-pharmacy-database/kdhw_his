# SQL Backup Import System

## Overview

The SQL Backup Import system provides a web-based interface for importing SQL backup files into the healthcare management database. The system automatically handles ID conflicts, synchronizes lab records with service records, and fixes known schema inconsistencies.

## Documentation

This feature includes comprehensive documentation:

1. **[User Guide](./SQL_BACKUP_IMPORT_GUIDE.md)** - Complete guide for end users

   - How to upload and import SQL backup files
   - File format requirements
   - Error messages and troubleshooting
   - Best practices

2. **[Troubleshooting Guide](./SQL_BACKUP_IMPORT_TROUBLESHOOTING.md)** - Solutions to common issues

   - Statement format issues
   - Foreign key constraint violations
   - File upload problems
   - Performance issues

3. **[Configuration Guide](./SQL_BACKUP_IMPORT_CONFIG.md)** - Configuration reference for administrators

   - Environment variable reference
   - Configuration examples for different environments
   - Performance tuning guidelines
   - Database connection settings

4. **[Design Document](../.kiro/specs/sql-backup-import/design.md)** - Technical design for developers
   - System architecture
   - Component interfaces
   - Data models
   - Correctness properties

## Quick Start

### For Users

1. Navigate to the Import page in the application
2. Select your `.sql` backup file
3. Click "Upload and Import"
4. Review the results and warnings

See the [User Guide](./SQL_BACKUP_IMPORT_GUIDE.md) for detailed instructions.

### For Administrators

The system works with default configuration out of the box. To customize:

1. Copy `.env.example` to `.env`
2. Set environment variables as needed:
   ```bash
   IMPORT_MAX_FILE_SIZE="500MB"
   IMPORT_BATCH_SIZE="100"
   IMPORT_TIMEOUT="30m"
   ```
3. Restart the application

See the [Configuration Guide](./SQL_BACKUP_IMPORT_CONFIG.md) for all options.

### For Developers

The import system is organized into modular services:

```typescript
import {
  // Parser service
  parseSqlLine,
  streamParseSql,

  // Transformer service
  fetchMaxIds,
  transformStatement,

  // Executor service
  executeImport,

  // Configuration
  importConfig,

  // Types
  ParsedStatement,
  TransformConfig,
  ImportSummary,
} from '@/lib/import';
```

See the [Design Document](../.kiro/specs/sql-backup-import/design.md) for architecture details.

## Features

### Automatic ID Remapping

- Assigns new sequential IDs to service table records
- Prevents conflicts with existing database records
- Maintains mappings between old and new IDs

### Lab Record Synchronization

- Automatically synchronizes lab record IDs with their source service records
- Maps lab source codes to service tables
- Handles missing mappings gracefully

### Schema Fixes

- Corrects known column name typos
- Converts identifiers to uppercase
- Replaces double quotes with backticks

### Transaction Safety

- All imports execute within a database transaction
- Automatic rollback on any error
- No partial imports

### Audit Logging

- Logs all ID remappings
- Tracks warnings and errors
- Records import duration and row counts

## System Requirements

- Node.js 18+
- MySQL/MariaDB database
- Prisma ORM
- Next.js 14+

## Configuration

Key configuration options:

| Variable                  | Default | Description          |
| ------------------------- | ------- | -------------------- |
| `IMPORT_MAX_FILE_SIZE`    | 500MB   | Maximum file size    |
| `IMPORT_BATCH_SIZE`       | 100     | Statements per batch |
| `IMPORT_TIMEOUT`          | 30m     | Import timeout       |
| `IMPORT_ENABLE_AUDIT_LOG` | true    | Enable audit logging |

See [Configuration Guide](./SQL_BACKUP_IMPORT_CONFIG.md) for complete reference.

## Error Handling

The system provides detailed error messages for:

- File validation errors (invalid type, too large, empty)
- SQL parsing errors (syntax errors, malformed statements)
- Database errors (connection failures, constraint violations, timeouts)
- Transaction errors (automatic rollback)

See [User Guide](./SQL_BACKUP_IMPORT_GUIDE.md) for troubleshooting.

## Testing

The system includes comprehensive tests:

- **Unit Tests**: Test individual functions and components
- **Property-Based Tests**: Verify universal properties across many inputs
- **Integration Tests**: Test end-to-end workflows

Run tests:

```bash
npm test
```

## Performance

- Streams large files line-by-line for memory efficiency
- Batches SQL statements for optimal database performance
- Configurable batch size and timeout
- Handles files up to 500MB (configurable)

## Security

- File type validation (only .sql files)
- File size limits (prevents DoS attacks)
- Transaction isolation (prevents partial imports)
- Audit logging (tracks all operations)
- Authentication required (admin access only)

## Support

For issues or questions:

1. Check the [User Guide](./SQL_BACKUP_IMPORT_GUIDE.md) troubleshooting section
2. Review error messages and audit logs
3. Contact your system administrator
4. Refer to the [Configuration Guide](./SQL_BACKUP_IMPORT_CONFIG.md) for tuning

## License

Part of the Healthcare Information Management System (HMIS).
