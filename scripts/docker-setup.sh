#!/bin/bash

# LearnFlo Docker Setup Script
# This script sets up the complete Docker environment for LearnFlo

set -e

echo "🚀 Setting up LearnFlo Docker Environment..."

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Function to print colored output
print_status() {
    echo -e "${BLUE}[INFO]${NC} $1"
}

print_success() {
    echo -e "${GREEN}[SUCCESS]${NC} $1"
}

print_warning() {
    echo -e "${YELLOW}[WARNING]${NC} $1"
}

print_error() {
    echo -e "${RED}[ERROR]${NC} $1"
}

# Check if Docker is installed
if ! command -v docker &> /dev/null; then
    print_error "Docker is not installed. Please install Docker first."
    exit 1
fi

# Check if Docker Compose is installed (support both docker-compose and docker compose)
if ! command -v docker-compose &> /dev/null && ! docker compose version &> /dev/null; then
    print_error "Docker Compose is not installed. Please install Docker Compose first."
    exit 1
fi

print_success "Docker and Docker Compose are installed"

# Create necessary directories
print_status "Creating Docker directories..."
mkdir -p docker/postgres/data
mkdir -p docker/postgres/logs
mkdir -p docker/redis/data
mkdir -p docker/pgadmin/data
mkdir -p docker/elasticsearch/data
mkdir -p docker/prometheus/data
mkdir -p docker/grafana/data

print_success "Directories created"

# Set proper permissions
print_status "Setting directory permissions..."
chmod 755 docker/postgres/data
chmod 755 docker/redis/data
chmod 755 docker/pgadmin/data
chmod 755 docker/elasticsearch/data
chmod 755 docker/prometheus/data
chmod 755 docker/grafana/data

print_success "Permissions set"

# Make backup scripts executable
print_status "Making backup scripts executable..."
chmod +x docker/postgres/backups/*.sh

print_success "Backup scripts made executable"

# Copy environment file if it doesn't exist
if [ ! -f .env.docker ]; then
    print_status "Creating environment file..."
    cp env.docker.example .env.docker
    print_warning "Please edit .env.docker with your specific configuration"
else
    print_status "Environment file already exists"
fi

# Check if .env file exists for the application
if [ ! -f .env ]; then
    print_status "Creating application environment file..."
    cp env.example .env
    print_warning "Please edit .env with your application configuration"
else
    print_status "Application environment file already exists"
fi

# Function to start services
start_services() {
    local environment=$1
    print_status "Starting services in $environment mode..."
    
    if [ "$environment" = "dev" ]; then
        docker compose -f docker-compose.yml -f docker-compose.dev.yml up -d
    elif [ "$environment" = "prod" ]; then
        docker compose -f docker-compose.yml -f docker-compose.prod.yml up -d
    else
        docker compose up -d
    fi
    
    print_success "Services started successfully"
}

# Function to check service health
check_services() {
    print_status "Checking service health..."
    
    # Wait for services to be ready
    sleep 10
    
    # Check PostgreSQL
    if docker compose exec -T postgres pg_isready -U learnflo_user -d learnflo > /dev/null 2>&1; then
        print_success "PostgreSQL is ready"
    else
        print_warning "PostgreSQL is not ready yet"
    fi
    
    # Check Redis
    if docker compose exec -T redis redis-cli ping > /dev/null 2>&1; then
        print_success "Redis is ready"
    else
        print_warning "Redis is not ready yet"
    fi
    
    # Check PgAdmin
    if curl -s http://localhost:5050 > /dev/null 2>&1; then
        print_success "PgAdmin is accessible at http://localhost:5050"
    else
        print_warning "PgAdmin is not accessible yet"
    fi
}

# Function to display connection information
display_info() {
    echo ""
    print_success "🎉 LearnFlo Docker Environment Setup Complete!"
    echo ""
    echo "📊 Service Information:"
    echo "  • PostgreSQL: localhost:5432"
    echo "  • Redis: localhost:6379"
    echo "  • PgAdmin: http://localhost:5050"
    echo "  • MailHog: http://localhost:8025 (dev only)"
    echo "  • Elasticsearch: http://localhost:9200 (dev only)"
    echo "  • Prometheus: http://localhost:9090 (prod only)"
    echo "  • Grafana: http://localhost:3001 (prod only)"
    echo ""
    echo "🔧 Useful Commands:"
    echo "  • View logs: docker compose logs -f"
    echo "  • Stop services: docker compose down"
    echo "  • Restart services: docker compose restart"
    echo "  • Backup database: docker compose exec postgres /backups/backup.sh"
    echo "  • Restore database: docker compose exec postgres /backups/restore.sh <backup_file>"
    echo ""
    echo "📝 Next Steps:"
    echo "  1. Update your .env file with the database connection string"
    echo "  2. Run database migrations in your NestJS application"
    echo "  3. Start your LearnFlo API application"
    echo ""
}

# Main script logic
case "${1:-dev}" in
    "dev")
        start_services "dev"
        check_services
        display_info
        ;;
    "prod")
        start_services "prod"
        check_services
        display_info
        ;;
    "stop")
        print_status "Stopping all services..."
        docker compose down
        print_success "Services stopped"
        ;;
    "restart")
        print_status "Restarting services..."
        docker compose restart
        print_success "Services restarted"
        ;;
    "logs")
        docker compose logs -f
        ;;
    "clean")
        print_warning "This will remove all data. Are you sure? (y/N)"
        read -r response
        if [[ "$response" =~ ^([yY][eE][sS]|[yY])$ ]]; then
            print_status "Cleaning up Docker environment..."
            docker compose down -v
            rm -rf docker/*/data
            print_success "Cleanup completed"
        else
            print_status "Cleanup cancelled"
        fi
        ;;
    *)
        echo "Usage: $0 {dev|prod|stop|restart|logs|clean}"
        echo ""
        echo "Commands:"
        echo "  dev     - Start services in development mode (default)"
        echo "  prod    - Start services in production mode"
        echo "  stop    - Stop all services"
        echo "  restart - Restart all services"
        echo "  logs    - View service logs"
        echo "  clean   - Remove all data and containers"
        exit 1
        ;;
esac 