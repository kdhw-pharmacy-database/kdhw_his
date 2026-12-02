# SQL Backup Import - Configuration Guide

## Overview

The SQL Backup Import system can be configured through environment variables to customize behavior for different deployment scenarios. All configuration values have sensible defaults and are optional.

## Environment Variables

### File Size Configuration

#### IMPORT_MAX_FILE_SIZE

Maximum allowed file size for SQL backup uploads.

- **Format**: Number followed by unit (KB, MB, GB)
- **Default**: `500MB`
- **Examples**:
  - `500MB` - 500 megabytes
  - `1GB` - 1 gigabyte
  - `250MB` - 250 megabytes

**Usage:**

```bash
IMPORT_MAX_FILE_SIZE="500MB"
```

**Considerations:**

- Larger values allow bigger files but may cause memory issues
- Consider your server's available memory
- Files over 1GB may take a very long time to process

#### IMPORT_FILE_SIZE_WARNING

File size threshold at which to display a warning to users about potential processing time.

- **Format**: Number followed by unit (KB, MB, GB)
- **Default**: `100MB`
- **Examples**:
  - `100MB` - 100 megabytes
  - `50MB` - 50 megabytes

**Usage:**

```bash
IMPORT_FILE_SIZE_WARNING="100MB"
```

**Considerations:**

- Should be less than `IMPORT_MAX_FILE_SIZE`
- Helps users understand when imports may take longer

### Database Configuration

#### IMPORT_BATCH_SIZE

Number of SQL statements to execute in each database batch.

- **Format**: Integer number
- **Default**: `100`
- **Range**: 1 to 1000 (recommended)
- **Examples**:
  - `100` - 100 statements per batch
  - `50` - 50 statements per batch
  - `200` - 200 statements per batch

**Usage:**

```bash
IMPORT_BATCH_SIZE="100"
```

**Considerations:**

- Smaller values: More frequent commits, slower overall but more granular progress
- Larger values: Fewer commits, faster overall but may cause transaction timeouts
- Recommended range: 50-200 for most use cases

#### IMPORT_MAX_RETRIES

Maximum number of retry attempts for database operations that fail due to transient errors (e.g., deadlocks).

- **Format**: Integer number
- **Default**: `3`
- **Range**: 0 to 10 (recommended)
- **Examples**:
  - `3` - Retry up to 3 times
  - `5` - Retry up to 5 times
  - `0` - No retries

**Usage:**

```bash
IMPORT_MAX_RETRIES="3"
```

**Considerations:**

- Higher values increase resilience to transient errors
- Too many retries may mask underlying issues
- 3-5 retries is usually sufficient

#### IMPORT_TIMEOUT

Maximum time allowed for an import operation to complete.

- **Format**: Number followed by unit (s, m, h)
- **Default**: `30m` (30 minutes)
- **Examples**:
  - `30m` - 30 minutes
  - `1h` - 1 hour
  - `300s` - 300 seconds (5 minutes)

**Usage:**

```bash
IMPORT_TIMEOUT="30m"
```

**Considerations:**

- Should be long enough for your largest expected imports
- Too short may cause legitimate imports to fail
- Too long may tie up resources for failed imports

### Logging Configuration

#### IMPORT_ENABLE_AUDIT_LOG

Enable detailed audit logging for all import operations.

- **Format**: Boolean (true/false)
- **Default**: `true`
- **Examples**:
  - `true` - Enable audit logging
  - `false` - Disable audit logging

**Usage:**

```bash
IMPORT_ENABLE_AUDIT_LOG="true"
```

**Considerations:**

- Audit logs track all ID remappings and warnings
- Useful for troubleshooting and compliance
- Minimal performance impact
- Recommended to keep enabled

#### IMPORT_ENABLE_VERBOSE_LOG

Enable verbose console logging for debugging.

- **Format**: Boolean (true/false)
- **Default**: `false` (automatically `true` in development mode)
- **Examples**:
  - `true` - Enable verbose logging
  - `false` - Disable verbose logging

**Usage:**

```bash
IMPORT_ENABLE_VERBOSE_LOG="false"
```

**Considerations:**

- Logs detailed information about each step
- Useful for debugging issues
- May produce a lot of log output
- Automatically enabled in development mode

## Configuration Examples

### Development Environment

For local development with verbose logging:

```bash
# .env.local
NODE_ENV='development'
IMPORT_MAX_FILE_SIZE="100MB"
IMPORT_FILE_SIZE_WARNING="50MB"
IMPORT_BATCH_SIZE="50"
IMPORT_MAX_RETRIES="3"
IMPORT_TIMEOUT="10m"
IMPORT_ENABLE_AUDIT_LOG="true"
IMPORT_ENABLE_VERBOSE_LOG="true"
```

### Production Environment

For production with larger files and longer timeouts:

```bash
# .env
NODE_ENV='production'
IMPORT_MAX_FILE_SIZE="500MB"
IMPORT_FILE_SIZE_WARNING="100MB"
IMPORT_BATCH_SIZE="100"
IMPORT_MAX_RETRIES="5"
IMPORT_TIMEOUT="1h"
IMPORT_ENABLE_AUDIT_LOG="true"
IMPORT_ENABLE_VERBOSE_LOG="false"
```

### High-Performance Environment

For servers with lots of memory and fast databases:

```bash
# .env
IMPORT_MAX_FILE_SIZE="1GB"
IMPORT_FILE_SIZE_WARNING="200MB"
IMPORT_BATCH_SIZE="200"
IMPORT_MAX_RETRIES="3"
IMPORT_TIMEOUT="2h"
IMPORT_ENABLE_AUDIT_LOG="true"
IMPORT_ENABLE_VERBOSE_LOG="false"
```

### Resource-Constrained Environment

For servers with limited resources:

```bash
# .env
IMPORT_MAX_FILE_SIZE="100MB"
IMPORT_FILE_SIZE_WARNING="25MB"
IMPORT_BATCH_SIZE="50"
IMPORT_MAX_RETRIES="3"
IMPORT_TIMEOUT="15m"
IMPORT_ENABLE_AUDIT_LOG="true"
IMPORT_ENABLE_VERBOSE_LOG="false"
```

## Validation and Warnings

The system automatically validates configuration on startup and logs warnings for potentially problematic values:

- **Max file size > 1GB**: Warning about potential memory issues
- **Batch size < 10**: Warning about performance impact
- **Batch size > 1000**: Warning about potential transaction timeouts
- **Warning threshold >= Max size**: Warning about incorrect threshold
- **Timeout < 60 seconds**: Warning about imports potentially failing

## Viewing Current Configuration

In development mode with verbose logging enabled, the current configuration is logged on startup:

```
SQL Backup Import Configuration:
  Max File Size: 500MB
  Warning Threshold: 100MB
  Batch Size: 100
  Max Retry Attempts: 3
  Import Timeout: 1800s
  Audit Logging: enabled
  Verbose Logging: enabled
```

## Programmatic Access

Developers can access the configuration in code:

```typescript
import { importConfig, logConfig, validateConfig } from '@/lib/import';

// Access configuration values
//console.log(importConfig.maxFileSize);
//console.log(importConfig.batchSize);

// Log current configuration
logConfig();

// Validate configuration
validateConfig();
```

## Best Practices

1. **Start with defaults**: The default values work well for most use cases
2. **Test changes**: Test configuration changes in a development environment first
3. **Monitor performance**: Watch import times and adjust batch size accordingly
4. **Keep audit logging enabled**: Useful for troubleshooting and compliance
5. **Document changes**: Keep track of why you changed configuration values
6. **Use environment-specific files**: Different values for development, staging, production

## Troubleshooting

### Imports are slow

- Increase `IMPORT_BATCH_SIZE` (try 150-200)
- Check database performance
- Consider upgrading server resources

### Imports timeout

- Increase `IMPORT_TIMEOUT`
- Decrease `IMPORT_BATCH_SIZE` to reduce transaction size
- Split large files into smaller chunks

### Out of memory errors

- Decrease `IMPORT_MAX_FILE_SIZE`
- Increase server memory
- Process files in smaller batches

### Frequent deadlocks

- Increase `IMPORT_MAX_RETRIES`
- Decrease `IMPORT_BATCH_SIZE`
- Check for concurrent database operations

## Database Connection Settings

The import system uses the standard Prisma database connection configured via `DATABASE_URL`:

```bash
DATABASE_URL='mysql://user:password@host:port/database'
```

### Connection Pool Settings

For high-volume imports, you may want to adjust Prisma's connection pool settings in `prisma/schema.prisma`:

```prisma
datasource db {
  provider = "mysql"
  url      = env("DATABASE_URL")

  // Optional: Adjust connection pool
  // connectionLimit = 10
}
```

### Transaction Timeout

MySQL transaction timeout can be configured at the database level:

```sql
SET GLOBAL innodb_lock_wait_timeout = 120;
```

## Security Considerations

1. **File size limits**: Prevent denial-of-service attacks by limiting file sizes
2. **Timeout limits**: Prevent resource exhaustion with reasonable timeouts
3. **Audit logging**: Keep enabled for security auditing
4. **Access control**: Ensure only authorized users can access the import feature

## Support

For issues with configuration:

1. Check the validation warnings on startup
2. Review the configuration guide
3. Test with default values first
4. Contact support with your configuration and error messages
