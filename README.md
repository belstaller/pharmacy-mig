# Pharmacy Migration

A full-stack web application for pharmacy data migration and management, built with Angular, Node.js, Express, and PostgreSQL.

## Tech Stack

- **Frontend**: Angular 17+ with TypeScript
- **Backend**: Node.js with Express.js and TypeScript
- **Database**: PostgreSQL
- **Containerization**: Docker & Docker Compose
- **Package Manager**: npm

## Project Structure

```
pharmacy-migration/
├── frontend/                 # Angular application
│   ├── src/
│   ├── angular.json
│   ├── package.json
│   └── tsconfig.json
├── backend/                  # Express.js API server
│   ├── src/
│   ├── package.json
│   └── tsconfig.json
├── database/                 # Database migrations and seeds
├── docker-compose.yml        # Docker services configuration
├── .gitignore
└── README.md
```

## Prerequisites

- Node.js (v18+)
- Docker and Docker Compose
- npm or yarn

## Quick Start

### Using Docker (Recommended)

1. Clone the repository
2. Start all services:
   ```bash
   docker-compose up -d
   ```
3. Access the application:
   - Frontend: http://localhost:4200
   - Backend API: http://localhost:3000
   - Database: localhost:5432

### Manual Setup

1. **Database Setup**
   ```bash
   # Start PostgreSQL (adjust connection details as needed)
   docker run --name pharmacy-postgres -e POSTGRES_DB=pharmacy_migration -e POSTGRES_USER=pharmacy_user -e POSTGRES_PASSWORD=pharmacy_pass -p 5432:5432 -d postgres:15
   ```

2. **Backend Setup**
   ```bash
   cd backend
   npm install
   npm run dev
   ```

3. **Frontend Setup**
   ```bash
   cd frontend
   npm install
   ng serve
   ```

## Development

### Available Scripts

**Backend:**
- `npm run dev` - Start development server with hot reload
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm test` - Run tests

**Frontend:**
- `ng serve` - Start development server
- `ng build` - Build for production
- `ng test` - Run unit tests
- `ng lint` - Run ESLint

### Environment Variables

Copy `.env.example` to `.env` and configure:

```env
# Database
DB_HOST=localhost
DB_PORT=5432
DB_NAME=pharmacy_migration
DB_USER=pharmacy_user
DB_PASSWORD=pharmacy_pass

# Server
PORT=3000
NODE_ENV=development

# JWT
JWT_SECRET=your-secret-key
```

## API Documentation

The API documentation will be available at `http://localhost:3000/api-docs` when running the backend server.

## Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

## License

This project is licensed under the MIT License.