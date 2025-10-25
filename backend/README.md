# Research Project Backend API

A comprehensive backend API for the Research Project Portfolio Website built with Node.js, Express, TypeScript, and SQLite.

## Features

- **Authentication System**: JWT-based authentication with admin roles
- **Content Management**: CRUD operations for all website content
- **File Upload/Download**: Document and presentation file management
- **Contact System**: Message handling with admin dashboard
- **Database**: SQLite with Knex.js query builder
- **Security**: Helmet, CORS, rate limiting, input validation
- **TypeScript**: Full type safety throughout the application

## API Endpoints

### Authentication
- `POST /api/auth/login` - Admin login
- `POST /api/auth/register` - Create new admin (admin only)
- `GET /api/auth/me` - Get current user
- `POST /api/auth/logout` - Logout

### Domain Sections
- `GET /api/domain` - Get all domain sections
- `GET /api/domain/:id` - Get single domain section
- `POST /api/domain` - Create domain section (admin)
- `PUT /api/domain/:id` - Update domain section (admin)
- `DELETE /api/domain/:id` - Delete domain section (admin)
- `PUT /api/domain/reorder` - Reorder sections (admin)

### Milestones
- `GET /api/milestones` - Get all milestones
- `GET /api/milestones/:id` - Get single milestone
- `POST /api/milestones` - Create milestone (admin)
- `PUT /api/milestones/:id` - Update milestone (admin)
- `DELETE /api/milestones/:id` - Delete milestone (admin)
- `PATCH /api/milestones/:id/status` - Update milestone status (admin)

### Documents
- `GET /api/documents` - Get all documents
- `GET /api/documents/:id` - Get single document
- `GET /api/documents/:id/download` - Download document
- `POST /api/documents/upload` - Upload document (admin)
- `PUT /api/documents/:id` - Update document (admin)
- `DELETE /api/documents/:id` - Delete document (admin)

### Presentations
- `GET /api/presentations` - Get all presentations
- `GET /api/presentations/:id` - Get single presentation
- `GET /api/presentations/:id/download` - Download presentation
- `POST /api/presentations/upload` - Upload presentation (admin)
- `PUT /api/presentations/:id` - Update presentation (admin)
- `DELETE /api/presentations/:id` - Delete presentation (admin)

### Contact
- `POST /api/contact` - Submit contact message (public)
- `GET /api/contact` - Get all messages (admin)
- `GET /api/contact/:id` - Get single message (admin)
- `PATCH /api/contact/:id/status` - Update message status (admin)
- `DELETE /api/contact/:id` - Delete message (admin)
- `GET /api/contact/stats/overview` - Get message statistics (admin)

## Setup Instructions

### 1. Install Dependencies
```bash
cd backend
npm install
```

### 2. Environment Configuration
```bash
cp env.example .env
```

Edit `.env` file with your configuration:
```env
PORT=3001
NODE_ENV=development
DATABASE_URL=./database.sqlite
JWT_SECRET=your-super-secret-jwt-key-here
JWT_EXPIRES_IN=7d
MAX_FILE_SIZE=10485760
UPLOAD_PATH=./uploads
FRONTEND_URL=http://localhost:3000
```

### 3. Database Setup
```bash
# Run migrations
npm run db:migrate

# Seed initial data
npm run db:seed
```

### 4. Start Development Server
```bash
npm run dev
```

The API will be available at `http://localhost:3001`

## Default Admin Credentials

- **Username**: admin
- **Password**: admin123

## File Upload Configuration

- **Documents**: PDF, DOC, DOCX, TXT files
- **Presentations**: PPTX, PPT, PDF files
- **Max File Size**: 10MB (configurable)
- **Upload Directory**: `./uploads/`

## Security Features

- JWT authentication with configurable expiration
- Password hashing with bcrypt
- Rate limiting (100 requests per 15 minutes)
- CORS protection
- Helmet security headers
- Input validation with Zod
- File type validation
- SQL injection protection with Knex.js

## Development

### Project Structure
```
backend/
├── src/
│   ├── database/
│   │   ├── config.ts
│   │   ├── migrate.ts
│   │   └── seed.ts
│   ├── middleware/
│   │   ├── auth.ts
│   │   └── upload.ts
│   ├── routes/
│   │   ├── auth.ts
│   │   ├── domain.ts
│   │   ├── milestones.ts
│   │   ├── documents.ts
│   │   ├── presentations.ts
│   │   └── contact.ts
│   └── index.ts
├── uploads/
├── package.json
├── tsconfig.json
└── README.md
```

### Scripts
- `npm run dev` - Start development server with hot reload
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run db:migrate` - Run database migrations
- `npm run db:seed` - Seed database with initial data

## API Documentation

### Authentication
All admin endpoints require a valid JWT token in the Authorization header:
```
Authorization: Bearer <your-jwt-token>
```

### Error Responses
All endpoints return consistent error responses:
```json
{
  "error": "Error message",
  "details": "Additional error details (development only)"
}
```

### Success Responses
- **200**: Success with data
- **201**: Created successfully
- **400**: Validation error
- **401**: Unauthorized
- **403**: Forbidden
- **404**: Not found
- **500**: Internal server error
