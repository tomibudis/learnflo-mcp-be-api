# LearnFlo Docker Environment

This directory contains the complete Docker environment setup for the LearnFlo application, including PostgreSQL database, Redis cache, and additional development/production tools.

## 🚀 Quick Start

### Prerequisites

- Docker (v20.10 or higher)
- Docker Compose (v2.0 or higher)

### Setup

1. **Clone and navigate to the project:**

   ```bash
   cd learflo-be-api
   ```

2. **Run the setup script:**

   ```bash
   chmod +x scripts/docker-setup.sh
   ./scripts/docker-setup.sh dev
   ```

3. **Update your application environment:**
   ```bash
   # Edit .env file with the database connection string
   DATABASE_URL=postgresql://learnflo_user:learnflo_secure_password_2024@localhost:5432/learnflo?schema=public
   REDIS_URL=redis://:learnflo_redis_password_2024@localhost:6379
   ```

## 📁 File Structure

```
docker/
├── postgres/
│   ├── init/
│   │   └── 01-init.sql          # Database schema initialization
│   ├── backups/
│   │   ├── backup.sh            # Database backup script
│   │   ├── restore.sh           # Database restore script
│   │   └── setup-cron.sh        # Automated backup setup
│   ├── data/                    # PostgreSQL data directory
│   └── logs/                    # PostgreSQL logs
├── redis/
│   └── data/                    # Redis data directory
├── pgadmin/
│   ├── data/                    # PgAdmin data directory
│   └── servers.json             # PgAdmin server configuration
├── elasticsearch/
│   └── data/                    # Elasticsearch data directory
├── prometheus/
│   └── prometheus.yml           # Prometheus configuration
└── grafana/
    └── provisioning/            # Grafana provisioning

scripts/
└── docker-setup.sh              # Main setup script

docker-compose.yml               # Base Docker Compose configuration
docker-compose.dev.yml           # Development overrides
docker-compose.prod.yml          # Production overrides
env.docker.example               # Docker environment variables template
```

## 🔧 Services

### Core Services

| Service    | Port | Description             |
| ---------- | ---- | ----------------------- |
| PostgreSQL | 5432 | Primary database        |
| Redis      | 6379 | Caching and sessions    |
| PgAdmin    | 5050 | Database administration |

### Development Services

| Service       | Port | Description   |
| ------------- | ---- | ------------- |
| MailHog       | 8025 | Email testing |
| Elasticsearch | 9200 | Search engine |

### Production Services

| Service    | Port | Description           |
| ---------- | ---- | --------------------- |
| Prometheus | 9090 | Metrics collection    |
| Grafana    | 3001 | Metrics visualization |

## 🛠️ Usage

### Starting Services

```bash
# Development mode (default)
./scripts/docker-setup.sh dev

# Production mode
./scripts/docker-setup.sh prod

# Basic mode (core services only)
docker-compose up -d
```

### Managing Services

```bash
# Stop all services
./scripts/docker-setup.sh stop

# Restart services
./scripts/docker-setup.sh restart

# View logs
./scripts/docker-setup.sh logs

# Clean up everything
./scripts/docker-setup.sh clean
```

### Database Operations

```bash
# Create backup
docker-compose exec postgres /backups/backup.sh

# Restore from backup
docker-compose exec postgres /backups/restore.sh /backups/learnflo_backup_20240101_120000.sql.gz

# Connect to database
docker-compose exec postgres psql -U learnflo_user -d learnflo

# View database logs
docker-compose logs postgres
```

## 🔐 Security

### Environment Variables

Create a `.env.docker` file based on `env.docker.example`:

```bash
# PostgreSQL Configuration
POSTGRES_DB=learnflo
POSTGRES_USER=learnflo_user
POSTGRES_PASSWORD=your_secure_password_here
POSTGRES_PORT=5432

# Redis Configuration
REDIS_PASSWORD=your_redis_password_here

# PgAdmin Configuration
PGADMIN_EMAIL=admin@yourdomain.com
PGADMIN_PASSWORD=your_pgadmin_password_here
```

### Production Security

- All production services bind to localhost only
- SSL/TLS enabled for PostgreSQL
- Strong passwords required
- Automated backups with encryption
- Monitoring and alerting

## 📊 Monitoring

### Health Checks

All services include health checks:

```bash
# Check service status
docker-compose ps

# View health check logs
docker-compose exec postgres pg_isready -U learnflo_user -d learnflo
docker-compose exec redis redis-cli ping
```

### Metrics Collection

In production mode, Prometheus collects metrics from:

- PostgreSQL performance metrics
- Redis performance metrics
- System resource usage
- Application metrics (when implemented)

### Visualization

Grafana provides dashboards for:

- Database performance
- System resources
- Application metrics
- Custom business metrics

## 🔄 Backup & Recovery

### Automated Backups

Backups are automatically created daily at 2 AM:

```bash
# View backup schedule
docker-compose exec postgres crontab -l

# Manual backup
docker-compose exec postgres /backups/backup.sh

# List available backups
ls -la docker/postgres/backups/
```

### Backup Retention

- Daily backups kept for 7 days
- Compressed with gzip
- Stored in `docker/postgres/backups/`

### Restore Process

```bash
# Restore from backup
docker-compose exec postgres /backups/restore.sh /backups/learnflo_backup_20240101_120000.sql.gz

# Verify restore
docker-compose exec postgres psql -U learnflo_user -d learnflo -c "SELECT COUNT(*) FROM users;"
```

## 🚀 Performance Optimization

### PostgreSQL Tuning

The Docker setup includes optimized PostgreSQL configuration:

- **Development**: 128MB shared buffers, 512MB effective cache
- **Production**: 1GB shared buffers, 4GB effective cache
- Parallel query processing enabled
- Autovacuum configured for optimal performance
- Query statistics tracking enabled

### Redis Optimization

- **Development**: 128MB memory limit
- **Production**: 1GB memory limit
- Persistence enabled with AOF
- LRU eviction policy

## 🐛 Troubleshooting

### Common Issues

1. **PostgreSQL container unhealthy or won't start:**

   ```bash
   # Check if it's a volume configuration issue
   docker-compose logs postgres

   # If you see "could not open configuration file" errors, fix volume configuration:
   # The docker-compose.yml should use simple named volumes, not bind mounts

   # Stop containers and remove volumes
   docker-compose down
   docker volume rm learflo-be-api_postgres_data

   # Start again
   docker-compose up -d
   ```

2. **Port conflicts:**

   ```bash
   # Check what's using the port
   lsof -i :5432

   # Change port in .env.docker
   POSTGRES_PORT=5433
   ```

3. **Permission issues:**

   ```bash
   # Fix directory permissions
   sudo chown -R $USER:$USER docker/
   chmod -R 755 docker/
   ```

4. **Database connection issues:**

   ```bash
   # Check if database is ready
   docker-compose exec postgres pg_isready -U learnflo_user -d learnflo

   # View database logs
   docker-compose logs postgres
   ```

5. **Service won't start:**

   ```bash
   # Check service logs
   docker-compose logs [service_name]

   # Restart specific service
   docker-compose restart [service_name]
   ```

### Logs

```bash
# View all logs
docker-compose logs -f

# View specific service logs
docker-compose logs -f postgres
docker-compose logs -f redis

# View last 100 lines
docker-compose logs --tail=100 postgres
```

## 🔄 Updates

### Updating Docker Images

```bash
# Pull latest images
docker-compose pull

# Restart services with new images
docker-compose up -d
```

### Schema Updates

```bash
# Apply new migrations
docker-compose exec postgres psql -U learnflo_user -d learnflo -f /docker-entrypoint-initdb.d/02-migration.sql
```

## 📚 Additional Resources

- [PostgreSQL Documentation](https://www.postgresql.org/docs/)
- [Redis Documentation](https://redis.io/documentation)
- [Docker Compose Documentation](https://docs.docker.com/compose/)
- [PgAdmin Documentation](https://www.pgadmin.org/docs/)

## 🤝 Contributing

When adding new services or modifying the Docker setup:

1. Update the appropriate Docker Compose file
2. Add health checks for new services
3. Update the setup script if needed
4. Document the changes in this README
5. Test in both development and production modes

## 📄 License

This Docker setup is part of the LearnFlo project and follows the same license terms.
