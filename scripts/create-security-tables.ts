import prisma from '@/prisma/client';

const statements = [
  `CREATE TABLE IF NOT EXISTS user_sessions (
    id VARCHAR(30) NOT NULL,
    userId INTEGER NOT NULL,
    userName VARCHAR(100) NULL,
    sessionId VARCHAR(64) NOT NULL,
    ipAddress VARCHAR(64) NULL,
    userAgent VARCHAR(512) NULL,
    browser VARCHAR(80) NULL,
    os VARCHAR(80) NULL,
    device VARCHAR(80) NULL,
    country VARCHAR(80) NULL,
    region VARCHAR(80) NULL,
    city VARCHAR(80) NULL,
    createdAt DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    lastSeenAt DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    expiresAt DATETIME(3) NOT NULL,
    revokedAt DATETIME(3) NULL,
    revokeReason VARCHAR(80) NULL,
    PRIMARY KEY (id),
    UNIQUE KEY user_sessions_sessionId_key (sessionId),
    KEY user_sessions_userId_idx (userId),
    KEY user_sessions_revokedAt_idx (revokedAt),
    CONSTRAINT user_sessions_userId_fkey FOREIGN KEY (userId) REFERENCES TBL_USER (USER_ID) ON DELETE CASCADE ON UPDATE CASCADE
  )`,
  `CREATE TABLE IF NOT EXISTS security_audit_logs (
    id VARCHAR(30) NOT NULL,
    userId INTEGER NULL,
    userName VARCHAR(100) NULL,
    event VARCHAR(40) NOT NULL,
    ipAddress VARCHAR(64) NULL,
    userAgent VARCHAR(512) NULL,
    browser VARCHAR(80) NULL,
    os VARCHAR(80) NULL,
    device VARCHAR(80) NULL,
    country VARCHAR(80) NULL,
    region VARCHAR(80) NULL,
    city VARCHAR(80) NULL,
    sessionId VARCHAR(64) NULL,
    detail VARCHAR(500) NULL,
    createdAt DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    PRIMARY KEY (id),
    KEY security_audit_logs_userId_idx (userId),
    KEY security_audit_logs_event_idx (event),
    KEY security_audit_logs_createdAt_idx (createdAt)
  )`,
];

for (const statement of statements) {
  await prisma.$executeRawUnsafe(statement);
}

console.log('user_sessions and security_audit_logs are ready');
await prisma.$disconnect();
