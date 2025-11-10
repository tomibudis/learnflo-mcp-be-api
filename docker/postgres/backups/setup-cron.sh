#!/bin/bash

# LearnFlo PostgreSQL Cron Backup Setup Script
# This script sets up automated daily backups using cron

set -e

# Configuration
BACKUP_SCRIPT="/backups/backup.sh"
CRON_SCHEDULE="0 2 * * *"  # Daily at 2 AM

echo "Setting up automated PostgreSQL backups..."

# Make backup script executable
chmod +x "$BACKUP_SCRIPT"

# Create cron job entry
CRON_JOB="$CRON_SCHEDULE $BACKUP_SCRIPT >> /var/log/cron.log 2>&1"

# Add to crontab if not already present
if ! crontab -l 2>/dev/null | grep -q "$BACKUP_SCRIPT"; then
    (crontab -l 2>/dev/null; echo "$CRON_JOB") | crontab -
    echo "Cron job added successfully"
else
    echo "Cron job already exists"
fi

# Create log file
touch /var/log/cron.log

# Start cron service
service cron start

echo "Automated backup setup completed"
echo "Backups will run daily at 2 AM"
echo "Logs will be written to /var/log/cron.log"

# Display current crontab
echo "Current crontab:"
crontab -l 