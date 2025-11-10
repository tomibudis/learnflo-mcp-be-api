# LearnFlo API

A RESTful API service built with NestJS framework, following clean architecture principles and best practices.

## Features

- 🚀 **NestJS Framework** - Modern, scalable Node.js framework
- 📚 **Swagger Documentation** - Auto-generated API documentation
- 🏥 **Health Checks** - Application health monitoring endpoints
- 👥 **User Management** - Complete CRUD operations for users
- ✅ **Validation** - Request validation using class-validator
- 🧪 **Testing** - Unit and E2E tests with Jest
- 🔧 **TypeScript** - Full TypeScript support with strict typing
- 📦 **Modular Architecture** - Clean, maintainable code structure

## Quick Start

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd learnflo-api
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp env.example .env
# Edit .env with your configuration
```

4. Start the development server:
```bash
npm run start:dev
```

The API will be available at `http://localhost:3000`

## API Documentation

Once the server is running, you can access the Swagger documentation at:
- **Swagger UI**: `http://localhost:3000/api/docs`

## Available Endpoints

### Health Check Endpoints

- `GET /api/v1/health` - Get application health status
- `GET /api/v1/health/ready` - Check if application is ready
- `GET /api/v1/health/alive` - Check if application is alive
- `GET /api/v1/health/admin/test` - Admin test endpoint

### User Management Endpoints

- `POST /api/v1/users` - Create a new user
- `GET /api/v1/users` - Get all users (with pagination)
- `GET /api/v1/users/:id` - Get user by ID
- `PUT /api/v1/users/:id` - Update user by ID
- `DELETE /api/v1/users/:id` - Delete user by ID
- `GET /api/v1/users/admin/test` - Admin test endpoint

## Project Structure

```
src/
├── common/                 # Shared code across modules
│   ├── dto/               # Common DTOs
│   └── types/             # Common TypeScript types
├── health/                # Health check module
│   ├── health.controller.ts
│   ├── health.service.ts
│   └── health.module.ts
├── users/                 # User management module
│   ├── dto/               # User-specific DTOs
│   ├── types/             # User types and interfaces
│   ├── users.controller.ts
│   ├── users.service.ts
│   └── users.module.ts
├── app.module.ts          # Main application module
└── main.ts               # Application entry point
```

## Scripts

- `npm run start` - Start the application
- `npm run start:dev` - Start the application in development mode with hot reload
- `npm run start:debug` - Start the application in debug mode
- `npm run start:prod` - Start the application in production mode
- `npm run build` - Build the application
- `npm run test` - Run unit tests
- `npm run test:watch` - Run unit tests in watch mode
- `npm run test:e2e` - Run end-to-end tests
- `npm run test:cov` - Run tests with coverage
- `npm run lint` - Run ESLint
- `npm run format` - Format code with Prettier

## Testing

### Unit Tests
```bash
npm run test
```

### E2E Tests
```bash
npm run test:e2e
```

### Test Coverage
```bash
npm run test:cov
```

## Environment Variables

Create a `.env` file in the root directory with the following variables:

```env
# Application Configuration
NODE_ENV=development
PORT=3000
APP_VERSION=1.0.0
```

## Development

### Code Style

This project follows the backend coding guidelines with:
- TypeScript strict typing
- Clean architecture principles
- SOLID principles
- Comprehensive testing
- JSDoc documentation

### Adding New Modules

1. Create a new module directory in `src/`
2. Create the module file (e.g., `feature.module.ts`)
3. Create controller and service files
4. Add DTOs and types as needed
5. Import the module in `app.module.ts`
6. Add tests for the new functionality

## Deployment

### Production Build

```bash
npm run build
npm run start:prod
```

### Docker (Future)

```bash
# Build the Docker image
docker build -t learnflo-api .

# Run the container
docker run -p 3000:3000 learnflo-api
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests for new functionality
5. Ensure all tests pass
6. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For support and questions, please open an issue in the repository. 