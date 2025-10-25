# Backend Setup Guide

This guide will help you set up the backend for your Research Project Portfolio Website.

## Prerequisites

- Node.js (v18 or higher)
- npm or pnpm
- Git

## Quick Setup

### 1. Navigate to Backend Directory
```bash
cd backend
```

### 2. Run Setup Script
```bash
node setup.js
```

This script will:
- Install all dependencies
- Create environment configuration
- Set up database
- Seed initial data
- Create upload directories

### 3. Start Development Server
```bash
npm run dev
```

The backend API will be available at `http://localhost:3001`

## Manual Setup

If you prefer to set up manually:

### 1. Install Dependencies
```bash
npm install
```

### 2. Environment Configuration
```bash
cp env.example .env
```

Edit `.env` file:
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

### 4. Start Server
```bash
npm run dev
```

## Default Admin Credentials

- **Username**: admin
- **Password**: admin123

## API Endpoints

### Authentication
- `POST /api/auth/login` - Admin login
- `GET /api/auth/me` - Get current user
- `POST /api/auth/logout` - Logout

### Content Management
- `GET /api/domain` - Get domain sections
- `GET /api/milestones` - Get milestones
- `GET /api/documents` - Get documents
- `GET /api/presentations` - Get presentations
- `POST /api/contact` - Submit contact message

### File Management
- `GET /api/documents/:id/download` - Download document
- `GET /api/presentations/:id/download` - Download presentation
- `POST /api/documents/upload` - Upload document (admin)
- `POST /api/presentations/upload` - Upload presentation (admin)

## Frontend Integration

The frontend has been updated to integrate with the backend:

1. **API Client**: `lib/api.ts` - Handles all API communication
2. **Contact Form**: `components/contact-form.tsx` - Integrated contact form
3. **Admin Dashboard**: `components/admin-dashboard.tsx` - Admin interface
4. **Admin Page**: `app/admin/page.tsx` - Admin login and dashboard

## Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `PORT` | Server port | 3001 |
| `NODE_ENV` | Environment | development |
| `DATABASE_URL` | Database file path | ./database.sqlite |
| `JWT_SECRET` | JWT signing secret | Generated randomly |
| `JWT_EXPIRES_IN` | Token expiration | 7d |
| `MAX_FILE_SIZE` | Max upload size (bytes) | 10485760 (10MB) |
| `UPLOAD_PATH` | Upload directory | ./uploads |
| `FRONTEND_URL` | Frontend URL for CORS | http://localhost:3000 |

## File Upload Configuration

### Supported File Types
- **Documents**: PDF, DOC, DOCX, TXT
- **Presentations**: PPTX, PPT, PDF

### Upload Limits
- Maximum file size: 10MB (configurable)
- Files are stored in `./uploads/` directory
- Unique filenames prevent conflicts

## Database Schema

### Tables
- `users` - Admin users
- `domain_sections` - Research domain content
- `milestones` - Project milestones
- `documents` - Document metadata
- `presentations` - Presentation metadata
- `contact_messages` - Contact form submissions

## Security Features

- JWT authentication
- Password hashing (bcrypt)
- Rate limiting (100 requests/15min)
- CORS protection
- Helmet security headers
- Input validation (Zod)
- File type validation
- SQL injection protection

## Development Scripts

```bash
npm run dev          # Start development server
npm run build        # Build for production
npm start            # Start production server
npm run db:migrate   # Run database migrations
npm run db:seed      # Seed database with initial data
```

## Troubleshooting

### Common Issues

1. **Port already in use**
   - Change `PORT` in `.env` file
   - Kill process using the port

2. **Database errors**
   - Delete `database.sqlite` file
   - Run `npm run db:migrate` and `npm run db:seed`

3. **File upload errors**
   - Check `uploads/` directory permissions
   - Verify `MAX_FILE_SIZE` setting

4. **CORS errors**
   - Update `FRONTEND_URL` in `.env`
   - Restart the server

### Logs
- Server logs are displayed in the console
- Database errors are logged with stack traces
- File upload errors include cleanup information

## Production Deployment

### Environment Setup
```env
NODE_ENV=production
PORT=3001
DATABASE_URL=/path/to/production/database.sqlite
JWT_SECRET=your-production-secret
FRONTEND_URL=https://your-domain.com
```

### Build and Start
```bash
npm run build
npm start
```

### Process Management
Use PM2 or similar for production:
```bash
npm install -g pm2
pm2 start dist/index.js --name "research-backend"
```

## Support

For issues or questions:
1. Check the logs for error messages
2. Verify environment variables
3. Ensure all dependencies are installed
4. Check file permissions for uploads directory
