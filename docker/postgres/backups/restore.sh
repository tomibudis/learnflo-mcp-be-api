#!/bin/bash

# LearnFlo PostgreSQL Restore Script
# This script restores PostgreSQL database from backup files

set -e

# Configuration
BACKUP_DIR="/backups"
POSTGRES_HOST="localhost"
POSTGRES_PORT="${POSTGRES_PORT:-5432}"
POSTGRES_DB="${POSTGRES_DB:-learnflo}"
POSTGRES_USER="${POSTGRES_USER:-learnflo_user}"
POSTGRES_PASSWORD="${POSTGRES_PASSWORD:-learnflo_password}"

# Check if backup file is provided
if [ $# -eq 0 ]; then
    echo "Usage: $0 <backup_file>"
    echo "Available backup files:"
    ls -la "$BACKUP_DIR"/*.sql.gz 2>/dev/null || echo "No backup files found"
    exit 1
fi

BACKUP_FILE="$1"

# Check if backup file exists
if [ ! -f "$BACKUP_FILE" ]; then
    echo "Error: Backup file '$BACKUP_FILE' not found"
    exit 1
fi

# Set PostgreSQL password environment variable
export PGPASSWORD="$POSTGRES_PASSWORD"

echo "Starting restore of database: $POSTGRES_DB"
echo "Backup file: $BACKUP_FILE"

# Check if backup file is compressed
if [[ "$BACKUP_FILE" == *.gz ]]; then
    echo "Decompressing backup file..."
    gunzip -c "$BACKUP_FILE" | pg_restore \
        --host="$POSTGRES_HOST" \
        --port="$POSTGRES_PORT" \
        --username="$POSTGRES_USER" \
        --dbname="$POSTGRES_DB" \
        --verbose \
        --clean \
        --if-exists \
        --no-owner \
        --no-privileges
else
    pg_restore \
        --host="$POSTGRES_HOST" \
        --port="$POSTGRES_PORT" \
        --username="$POSTGRES_USER" \
        --dbname="$POSTGRES_DB" \
        --verbose \
        --clean \
        --if-exists \
        --no-owner \
        --no-privileges \
        "$BACKUP_FILE"
fi

echo "Restore completed successfully"

# Optional: Run post-restore scripts
echo "Running post-restore scripts..."

# Reindex database for better performance
psql \
    --host="$POSTGRES_HOST" \
    --port="$POSTGRES_PORT" \
    --username="$POSTGRES_USER" \
    --dbname="$POSTGRES_DB" \
    --command="REINDEX DATABASE $POSTGRES_DB;"

# Update statistics
psql \
    --host="$POSTGRES_HOST" \
    --port="$POSTGRES_PORT" \
    --username="$POSTGRES_USER" \
    --dbname="$POSTGRES_DB" \
    --command="ANALYZE;"

echo "Post-restore maintenance completed"
echo "Database restore process completed successfully" 