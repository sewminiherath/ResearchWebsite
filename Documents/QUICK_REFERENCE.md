# 🚀 Quick Reference Guide

## 🏃‍♂️ Quick Start Commands

### Development Setup
```bash
# 1. Install dependencies
npm install
cd backend && npm install

# 2. Set up database
cd backend && node setup.js

# 3. Start development servers
npm run dev:network
```

### Manual Server Start
```bash
# Terminal 1 - Backend
cd backend
npm run dev

# Terminal 2 - Frontend  
npm run dev
```

## 🔧 Common Commands

### Frontend
```bash
npm run dev              # Start development server
npm run build            # Build for production
npm run start            # Start production server
npm run lint             # Run ESLint
npm run dev:network      # Start with network access
```

### Backend
```bash
cd backend
npm run dev              # Start development server
npm run db:migrate       # Run database migrations
npm run db:seed          # Seed database with sample data
```

## 🌐 Network Access

### URLs
- **Local**: http://localhost:3000
- **Network**: http://YOUR_IP:3000
- **Admin**: http://YOUR_IP:3000/admin
- **API**: http://YOUR_IP:3001

### Find Your IP
```bash
# Windows
ipconfig

# Mac/Linux
ifconfig
```

## 🔑 Default Credentials

### Admin Login
- **Username**: `admin`
- **Password**: `admin123`

## 📁 File Structure

```
RPwebsite/
├── app/                 # Next.js pages
├── components/          # React components
├── backend/            # Express.js backend
│   ├── src/
│   │   ├── routes/     # API routes
│   │   ├── middleware/ # Custom middleware
│   │   └── database/   # Database config
│   └── uploads/        # File uploads
├── lib/                # Utility functions
└── public/             # Static files
```

## 🗄️ Database Tables

| Table | Purpose |
|-------|---------|
| `users` | Admin users |
| `domain_sections` | Research domain content |
| `milestones` | Project milestones |
| `documents` | Research documents |
| `presentations` | Presentation files |
| `team_members` | Team member profiles |
| `contact_messages` | Contact form submissions |

## 🔌 Key API Endpoints

### Public Endpoints
- `GET /api/domain` - Domain sections
- `GET /api/milestones` - Project milestones
- `GET /api/documents` - Research documents
- `GET /api/presentations` - Presentations
- `GET /api/team-members` - Team members
- `POST /api/contact` - Submit contact form

### Admin Endpoints (Require Authentication)
- `POST /api/auth/login` - Admin login
- `POST /api/documents` - Upload document
- `POST /api/presentations` - Upload presentation
- `POST /api/team-members` - Add team member
- `PUT /api/team-members/:id` - Update team member
- `DELETE /api/team-members/:id` - Delete team member

## 🎨 Frontend Pages

| Page | Route | Purpose |
|------|-------|---------|
| Home | `/` | Main landing page |
| Domain | `/domain` | Research domain |
| Milestones | `/milestones` | Project milestones |
| Documents | `/documents` | Research documents |
| Presentations | `/presentations` | Presentations |
| About Us | `/about` | Team members & info |
| Contact | `/contact` | Contact form |
| Admin | `/admin` | Admin dashboard |

## 🔧 Environment Variables

### Frontend (`env.local`)
```env
NEXT_PUBLIC_BACKEND_URL=http://localhost:3001
```

### Backend (`backend/.env`)
```env
PORT=3001
JWT_SECRET=your-super-secret-jwt-key-here
UPLOADS_DIR=./uploads
MAX_FILE_SIZE=104857600
MAX_IMAGE_SIZE=5242880
```

## 🚨 Troubleshooting

### Common Issues

#### Port Already in Use
```bash
npx kill-port 3000 3001
```

#### Database Issues
```bash
cd backend
node setup.js
```

#### File Upload Issues
```bash
mkdir -p backend/uploads/{documents,presentations,members}
```

#### CORS Issues
Check backend CORS configuration in `backend/src/index.ts`

### Debug Commands
```bash
# Check backend health
curl http://localhost:3001/api/health

# Check frontend
curl http://localhost:3000

# Check network access
curl http://YOUR_IP:3000
```

## 📱 Mobile Testing

### Test on Mobile
1. Find your computer's IP address
2. Connect mobile device to same WiFi
3. Open browser and go to `http://YOUR_IP:3000`

### Network Configuration
- **Frontend**: Binds to `0.0.0.0:3000`
- **Backend**: Binds to `0.0.0.0:3001`
- **Firewall**: Allow ports 3000 and 3001

## 🔒 Security Notes

### Development
- ✅ Safe for local network
- ✅ CORS configured for development
- ✅ Basic authentication

### Production
- ⚠️ Use HTTPS
- ⚠️ Implement proper security
- ⚠️ Use environment variables
- ⚠️ Set up proper authentication

## 📊 File Upload Limits

| File Type | Size Limit | Allowed Extensions |
|-----------|------------|-------------------|
| Documents | 100MB | PDF, DOC, DOCX, TXT |
| Presentations | 100MB | PPT, PPTX, PDF |
| Images | 5MB | JPG, JPEG, PNG, GIF, WebP |

## 🎯 Development Tips

### Hot Reload
- Frontend: Automatic with Next.js
- Backend: Automatic with tsx
- Database: Restart backend after schema changes

### Debug Mode
```bash
# Enable debug logging
DEBUG=* npm run dev
```

### Database Management
```bash
# View database
sqlite3 backend/database.sqlite

# Backup database
cp backend/database.sqlite backup.sqlite

# Restore database
cp backup.sqlite backend/database.sqlite
```

## 🚀 Deployment Checklist

- [ ] Set production environment variables
- [ ] Build frontend (`npm run build`)
- [ ] Configure CORS for production domain
- [ ] Set up SSL certificates
- [ ] Configure file upload limits
- [ ] Set up monitoring
- [ ] Test all functionality

## 📞 Quick Help

### Reset Everything
```bash
# Stop all servers
npx kill-port 3000 3001

# Clean install
rm -rf node_modules backend/node_modules
npm install
cd backend && npm install

# Reset database
rm backend/database.sqlite
cd backend && node setup.js

# Start fresh
npm run dev:network
```

### Get Help
1. Check this guide
2. Review `DEVELOPMENT_GUIDE.md`
3. Check console logs
4. Verify network connectivity
5. Test with different browsers

---

**Happy coding! 🎉**
