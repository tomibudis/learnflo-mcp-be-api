#!/bin/bash

# LearnFlo PostgreSQL Backup Script
# This script creates automated backups of the PostgreSQL database

set -e

# Configuration
BACKUP_DIR="/backups"
POSTGRES_HOST="localhost"
POSTGRES_PORT="${POSTGRES_PORT:-5432}"
POSTGRES_DB="${POSTGRES_DB:-learnflo}"
POSTGRES_USER="${POSTGRES_USER:-learnflo_user}"
POSTGRES_PASSWORD="${POSTGRES_PASSWORD:-learnflo_password}"

# Create backup directory if it doesn't exist
mkdir -p "$BACKUP_DIR"

# Set backup filename with timestamp
BACKUP_FILE="$BACKUP_DIR/learnflo_backup_$(date +%Y%m%d_%H%M%S).sql"
COMPRESSED_BACKUP_FILE="$BACKUP_FILE.gz"

# Set PostgreSQL password environment variable
export PGPASSWORD="$POSTGRES_PASSWORD"

echo "Starting backup of database: $POSTGRES_DB"
echo "Backup file: $COMPRESSED_BACKUP_FILE"

# Create backup with pg_dump
pg_dump \
    --host="$POSTGRES_HOST" \
    --port="$POSTGRES_PORT" \
    --username="$POSTGRES_USER" \
    --dbname="$POSTGRES_DB" \
    --verbose \
    --clean \
    --if-exists \
    --create \
    --no-owner \
    --no-privileges \
    --format=custom \
    --file="$BACKUP_FILE"

# Compress the backup file
gzip "$BACKUP_FILE"

echo "Backup completed successfully: $COMPRESSED_BACKUP_FILE"

# Clean up old backups (keep last 7 days)
find "$BACKUP_DIR" -name "learnflo_backup_*.sql.gz" -mtime +7 -delete

echo "Old backups cleaned up"

# Optional: Upload to cloud storage (uncomment and configure as needed)
# aws s3 cp "$COMPRESSED_BACKUP_FILE" "s3://your-bucket/backups/"

echo "Backup process completed" 