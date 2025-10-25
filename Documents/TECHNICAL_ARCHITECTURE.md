# 🏗️ Technical Architecture

## System Overview

This document provides a detailed technical overview of the Research Project website architecture, including system design, data flow, security considerations, and performance optimizations.

## 🎯 System Architecture

### High-Level Architecture
```
┌─────────────────────────────────────────────────────────────────┐
│                        Client Layer                            │
├─────────────────────────────────────────────────────────────────┤
│  Web Browser (React/Next.js)  │  Mobile Browser  │  Admin UI  │
└─────────────────────────────────────────────────────────────────┘
                                │
                                ▼
┌─────────────────────────────────────────────────────────────────┐
│                      Application Layer                         │
├─────────────────────────────────────────────────────────────────┤
│  Next.js Frontend (Port 3000)  │  Express.js Backend (Port 3001) │
└─────────────────────────────────────────────────────────────────┘
                                │
                                ▼
┌─────────────────────────────────────────────────────────────────┐
│                       Data Layer                               │
├─────────────────────────────────────────────────────────────────┤
│  SQLite Database  │  File System (Uploads)  │  Static Assets   │
└─────────────────────────────────────────────────────────────────┘
```

### Component Architecture
```
Frontend (Next.js)
├── App Router
│   ├── Pages (app/*)
│   ├── Components (components/*)
│   ├── UI Library (shadcn/ui)
│   └── Utilities (lib/*)
│
Backend (Express.js)
├── Routes (src/routes/*)
├── Middleware (src/middleware/*)
├── Database (src/database/*)
└── File System (uploads/*)
```

## 🔄 Data Flow

### 1. User Request Flow
```
User Request → Next.js Router → Page Component → API Call → Express.js → Database → Response
```

### 2. Authentication Flow
```
Login Request → JWT Generation → Token Storage → Protected Routes → Token Validation
```

### 3. File Upload Flow
```
File Selection → Multer Middleware → File Validation → Storage → Database Record → Response
```

## 🗄️ Database Design

### Entity Relationship Diagram
```
Users (1) ──→ (M) Domain Sections
Users (1) ──→ (M) Milestones  
Users (1) ──→ (M) Documents
Users (1) ──→ (M) Presentations
Users (1) ──→ (M) Team Members
Users (1) ──→ (M) Contact Messages
```

### Database Schema Details

#### Users Table
```sql
CREATE TABLE users (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  username VARCHAR(50) UNIQUE NOT NULL,
  email VARCHAR(100) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  role VARCHAR(20) DEFAULT 'admin',
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
);
```

#### Content Tables
- **Domain Sections**: Research domain information
- **Milestones**: Project timeline and progress
- **Documents**: Research papers and files
- **Presentations**: Presentation files and metadata
- **Team Members**: Team member profiles and photos
- **Contact Messages**: Contact form submissions

### Indexing Strategy
```sql
-- Primary indexes
CREATE INDEX idx_users_username ON users(username);
CREATE INDEX idx_documents_type ON documents(type);
CREATE INDEX idx_presentations_date ON presentations(date);
CREATE INDEX idx_team_members_active ON team_members(is_active);
```

## 🔐 Security Architecture

### Authentication & Authorization
```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   Client        │    │   Backend       │    │   Database      │
│   (Browser)     │    │   (Express)     │    │   (SQLite)      │
└─────────────────┘    └─────────────────┘    └─────────────────┘
         │                       │                       │
         │ 1. Login Request      │                       │
         ├──────────────────────►│                       │
         │                       │ 2. Validate Creds    │
         │                       ├──────────────────────►│
         │                       │ 3. User Data         │
         │                       │◄──────────────────────┤
         │ 4. JWT Token          │                       │
         │◄──────────────────────┤                       │
         │                       │                       │
         │ 5. Store Token        │                       │
         │ (localStorage)         │                       │
         │                       │                       │
         │ 6. API Request + Token│                       │
         ├──────────────────────►│                       │
         │                       │ 7. Verify Token      │
         │                       │ 8. Process Request   │
         │ 9. Response           │                       │
         │◄──────────────────────┤                       │
```

### Security Layers

#### 1. Input Validation
```typescript
// Zod schema validation
const userSchema = z.object({
  username: z.string().min(3).max(50),
  password: z.string().min(6),
  email: z.string().email()
});
```

#### 2. Authentication Middleware
```typescript
export const authenticateToken = (req: AuthRequest, res: Response, next: NextFunction) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json({ error: 'Access token required' });
  }

  jwt.verify(token, process.env.JWT_SECRET!, (err, user) => {
    if (err) return res.status(403).json({ error: 'Invalid or expired token' });
    req.user = user;
    next();
  });
};
```

#### 3. File Upload Security
```typescript
// File type validation
const allowedTypes = ['.pdf', '.doc', '.docx', '.txt'];
const fileExt = path.extname(file.originalname).toLowerCase();

if (!allowedTypes.includes(fileExt)) {
  return cb(new Error('Invalid file type'));
}
```

#### 4. CORS Configuration
```typescript
app.use(cors({
  origin: true, // Allow all origins in development
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With']
}));
```

## 🚀 Performance Optimizations

### Frontend Optimizations

#### 1. Next.js Optimizations
```typescript
// next.config.mjs
const nextConfig = {
  images: {
    unoptimized: true, // For static exports
  },
  experimental: {
    serverComponentsExternalPackages: [],
  },
  // CORS headers for network access
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          {
            key: 'Access-Control-Allow-Origin',
            value: '*',
          },
        ],
      },
    ]
  },
}
```

#### 2. Component Optimization
```typescript
// Lazy loading for heavy components
const AdminDashboard = lazy(() => import('./admin-dashboard'));

// Memoization for expensive calculations
const MemoizedComponent = memo(({ data }) => {
  const processedData = useMemo(() => {
    return expensiveCalculation(data);
  }, [data]);
  
  return <div>{processedData}</div>;
});
```

#### 3. Image Optimization
```typescript
// Dynamic image loading with fallbacks
const getImageUrl = (member: TeamMember) => {
  if (member.image_path) {
    return `http://localhost:3001/uploads/members/${member.image_path.split('/').pop()}`;
  }
  return '/placeholder-user.jpg';
};
```

### Backend Optimizations

#### 1. Database Query Optimization
```typescript
// Efficient queries with proper indexing
const getTeamMembers = async () => {
  return await db('team_members')
    .where('is_active', true)
    .orderBy('order_index', 'asc')
    .orderBy('name', 'asc');
};
```

#### 2. File Upload Optimization
```typescript
// Multer configuration for optimal file handling
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, './uploads/documents/');
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, 'doc-' + uniqueSuffix + path.extname(file.originalname));
  }
});
```

#### 3. Rate Limiting
```typescript
// Rate limiting for API protection
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100 // limit each IP to 100 requests per windowMs
});
```

## 🌐 Network Architecture

### Development Network Setup
```
┌─────────────────────────────────────────────────────────────────┐
│                    Development Environment                      │
├─────────────────────────────────────────────────────────────────┤
│  Host Machine (192.168.43.218)                                │
│  ├── Frontend (0.0.0.0:3000)                                  │
│  ├── Backend (0.0.0.0:3001)                                   │
│  └── Database (SQLite file)                                    │
└─────────────────────────────────────────────────────────────────┘
                                │
                                ▼
┌─────────────────────────────────────────────────────────────────┐
│                    Network Devices                             │
├─────────────────────────────────────────────────────────────────┤
│  Mobile Phone    │  Tablet      │  Other Computer              │
│  (192.168.43.x)  │  (192.168.43.x) │  (192.168.43.x)           │
└─────────────────────────────────────────────────────────────────┘
```

### Network Configuration
```typescript
// Frontend network binding
npx next dev -H 0.0.0.0 -p 3000

// Backend network binding
const PORT = process.env.PORT || 3001;
app.listen(PORT, '0.0.0.0', () => {
  console.log(`Server running on port ${PORT}`);
});
```

## 📁 File System Architecture

### Upload Directory Structure
```
uploads/
├── documents/              # Research documents
│   ├── doc-1234567890.pdf
│   ├── doc-1234567891.docx
│   └── ...
├── presentations/          # Presentation files
│   ├── pres-1234567890.pptx
│   ├── pres-1234567891.pdf
│   └── ...
├── members/               # Team member photos
│   ├── member-1234567890.jpg
│   ├── member-1234567891.png
│   └── ...
└── thumbnails/             # Generated thumbnails
    ├── thumb-1234567890.jpg
    └── ...
```

### File Management Strategy
```typescript
// File naming convention
const generateFileName = (originalName: string, prefix: string) => {
  const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
  const extension = path.extname(originalName);
  return `${prefix}-${uniqueSuffix}${extension}`;
};

// File cleanup on deletion
const deleteFile = async (filePath: string) => {
  if (fs.existsSync(filePath)) {
    fs.unlinkSync(filePath);
  }
};
```

## 🔄 API Architecture

### RESTful API Design
```
GET    /api/domain          # List all domain sections
POST   /api/domain          # Create domain section
PUT    /api/domain/:id      # Update domain section
DELETE /api/domain/:id      # Delete domain section

GET    /api/milestones      # List all milestones
POST   /api/milestones      # Create milestone
PUT    /api/milestones/:id  # Update milestone
DELETE /api/milestones/:id  # Delete milestone

GET    /api/documents       # List all documents
POST   /api/documents       # Upload document
GET    /api/documents/:id/download # Download document
DELETE /api/documents/:id   # Delete document
```

### API Response Format
```typescript
// Success response
{
  "status": "success",
  "data": { ... },
  "message": "Operation completed successfully"
}

// Error response
{
  "status": "error",
  "error": "Error message",
  "details": { ... }
}
```

## 🧪 Testing Architecture

### Testing Strategy
```
┌─────────────────────────────────────────────────────────────────┐
│                        Testing Layers                          │
├─────────────────────────────────────────────────────────────────┤
│  Unit Tests     │  Integration Tests  │  E2E Tests             │
│  (Components)   │  (API Endpoints)    │  (User Workflows)      │
└─────────────────────────────────────────────────────────────────┘
```

### Test Configuration
```typescript
// Jest configuration for testing
module.exports = {
  testEnvironment: 'jsdom',
  setupFilesAfterEnv: ['<rootDir>/jest.setup.js'],
  moduleNameMapping: {
    '^@/(.*)$': '<rootDir>/$1',
  },
};
```

## 📊 Monitoring & Logging

### Logging Strategy
```typescript
// Morgan logging middleware
app.use(morgan('combined'));

// Custom logging
const logger = {
  info: (message: string) => console.log(`[INFO] ${new Date().toISOString()} - ${message}`),
  error: (message: string) => console.error(`[ERROR] ${new Date().toISOString()} - ${message}`),
  warn: (message: string) => console.warn(`[WARN] ${new Date().toISOString()} - ${message}`)
};
```

### Health Checks
```typescript
// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'OK', 
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
    memory: process.memoryUsage()
  });
});
```

## 🚀 Deployment Architecture

### Production Deployment Options

#### Option 1: Vercel + Railway
```
┌─────────────────┐    ┌─────────────────┐
│   Vercel        │    │   Railway      │
│   (Frontend)    │◄──►│   (Backend)    │
│   Next.js       │    │   Express.js   │
└─────────────────┘    └─────────────────┘
```

#### Option 2: Docker Deployment
```dockerfile
# Multi-stage Docker build
FROM node:18-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production

FROM node:18-alpine AS runner
WORKDIR /app
COPY --from=builder /app/node_modules ./node_modules
COPY . .
EXPOSE 3000 3001
CMD ["npm", "run", "start:prod"]
```

#### Option 3: Traditional Hosting
```
┌─────────────────────────────────────────────────────────────────┐
│                    Production Server                            │
├─────────────────────────────────────────────────────────────────┤
│  Nginx (Reverse Proxy)                                          │
│  ├── Frontend (Next.js)                                        │
│  ├── Backend (Express.js)                                       │
│  └── Database (SQLite/PostgreSQL)                              │
└─────────────────────────────────────────────────────────────────┘
```

## 🔧 Configuration Management

### Environment Configuration
```typescript
// Environment-specific configurations
const config = {
  development: {
    database: './database.sqlite',
    uploads: './uploads',
    cors: { origin: true }
  },
  production: {
    database: process.env.DATABASE_URL,
    uploads: process.env.UPLOADS_DIR,
    cors: { origin: process.env.ALLOWED_ORIGINS }
  }
};
```

### Feature Flags
```typescript
// Feature flag system
const features = {
  fileUpload: process.env.ENABLE_FILE_UPLOAD === 'true',
  teamManagement: process.env.ENABLE_TEAM_MANAGEMENT === 'true',
  networkAccess: process.env.ENABLE_NETWORK_ACCESS === 'true'
};
```

## 📈 Scalability Considerations

### Horizontal Scaling
- **Load Balancer**: Distribute requests across multiple instances
- **Database**: Move from SQLite to PostgreSQL/MySQL
- **File Storage**: Use cloud storage (AWS S3, Google Cloud Storage)
- **Caching**: Implement Redis for session management

### Vertical Scaling
- **Memory**: Increase Node.js heap size
- **CPU**: Optimize CPU-intensive operations
- **Storage**: Implement file compression and optimization

## 🔒 Security Best Practices

### Production Security Checklist
- [ ] Use HTTPS with SSL certificates
- [ ] Implement proper CORS policies
- [ ] Use environment variables for secrets
- [ ] Implement rate limiting
- [ ] Add input validation and sanitization
- [ ] Use secure file upload practices
- [ ] Implement proper error handling
- [ ] Add logging and monitoring
- [ ] Regular security updates
- [ ] Backup and recovery procedures

---

This technical architecture provides a comprehensive foundation for understanding, developing, and maintaining the Research Project website system.
