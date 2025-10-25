# Research Project Website

A full-stack web application for managing research project documentation, presentations, team members, and milestones.

## 🚀 Features

- **Document Management**: Upload, view, download, and manage research documents
- **Presentation Management**: Upload, view, download, and manage research presentations
- **Team Management**: Manage team members with photos and contact information
- **Admin Dashboard**: Complete admin interface for content management
- **Contact System**: Contact form for inquiries
- **Responsive Design**: Mobile-friendly interface
- **File Upload**: Support for various file formats (PDF, DOC, PPTX, etc.)

## 🛠️ Technology Stack

### Frontend
- **Next.js 16** - React framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **Lucide React** - Icons
- **React Hooks** - State management

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **TypeScript** - Type safety
- **SQLite** - Database
- **Knex.js** - SQL query builder
- **JWT** - Authentication
- **Multer** - File upload handling
- **Zod** - Data validation

## 📁 Project Structure

```
RPwebsite/
├── app/                    # Next.js app directory
│   ├── about/             # About Us page
│   ├── admin/             # Admin dashboard
│   ├── contact/           # Contact page
│   ├── documents/         # Documents page
│   ├── domain/            # Research domain page
│   ├── milestones/        # Project milestones page
│   ├── presentations/     # Presentations page
│   └── page.tsx          # Home page
├── backend/               # Backend API
│   ├── src/
│   │   ├── database/     # Database configuration
│   │   ├── middleware/   # Express middleware
│   │   └── routes/       # API routes
│   └── uploads/          # File uploads directory
├── components/           # React components
│   ├── ui/              # UI components
│   └── *.tsx            # Page components
├── hooks/               # Custom React hooks
├── lib/                 # Utility functions
└── public/              # Static assets
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v18 or higher)
- npm or pnpm

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/sewminiherath/ResearchWebsite.git
   cd ResearchWebsite
   ```

2. **Install Frontend Dependencies**
   ```bash
   npm install --legacy-peer-deps
   ```

3. **Install Backend Dependencies**
   ```bash
   cd backend
   npm install
   ```

4. **Set up Backend**
   ```bash
   cd backend
   node setup.js
   ```

5. **Start the Development Servers**

   **Backend (Terminal 1):**
   ```bash
   cd backend
   npm run dev
   ```

   **Frontend (Terminal 2):**
   ```bash
   npm run dev
   ```

6. **Access the Application**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:3001
   - Admin Dashboard: http://localhost:3000/admin

### Default Admin Credentials
- **Username**: admin
- **Password**: admin123

## 📚 API Endpoints

### Authentication
- `POST /api/auth/login` - Admin login
- `GET /api/auth/me` - Get current user

### Documents
- `GET /api/documents` - Get all documents
- `POST /api/documents/upload` - Upload document
- `GET /api/documents/:id/download` - Download document
- `PUT /api/documents/:id` - Update document
- `DELETE /api/documents/:id` - Delete document

### Presentations
- `GET /api/presentations` - Get all presentations
- `POST /api/presentations/upload` - Upload presentation
- `GET /api/presentations/:id/download` - Download presentation
- `PUT /api/presentations/:id` - Update presentation
- `DELETE /api/presentations/:id` - Delete presentation

### Team Members
- `GET /api/team-members` - Get all team members
- `POST /api/team-members` - Create team member
- `PUT /api/team-members/:id` - Update team member
- `DELETE /api/team-members/:id` - Delete team member
- `POST /api/team-members/:id/upload-image` - Upload member image

### Contact
- `POST /api/contact` - Submit contact form

## 🔧 Configuration

### Environment Variables

**Backend (.env):**
```env
PORT=3001
JWT_SECRET=your_jwt_secret_here
UPLOADS_DIR=./uploads
MAX_FILE_SIZE=104857600
MAX_IMAGE_SIZE=5242880
```

**Frontend (.env.local):**
```env
NEXT_PUBLIC_BACKEND_URL=http://localhost:3001
```

## 📱 Features Overview

### Admin Dashboard
- **Document Management**: Upload, edit, delete documents
- **Presentation Management**: Upload, edit, delete presentations
- **Team Management**: Add, edit, remove team members
- **File Upload**: Support for large files (up to 100MB)

### Public Pages
- **Home**: Project overview and navigation
- **About Us**: Team information and project details
- **Documents**: Public document library
- **Presentations**: Public presentation library
- **Contact**: Contact form for inquiries

### File Management
- **Supported Formats**: PDF, DOC, DOCX, PPT, PPTX, TXT
- **File Size Limits**: Up to 100MB for documents/presentations
- **Image Upload**: Team member photos (up to 5MB)
- **Download**: Secure file download system

## 🌐 Network Access

To run the website on any IP address:

```bash
# Frontend with network access
npm run dev:network

# Or use the batch file (Windows)
start-network.bat
```

## 📖 Documentation

- [Development Guide](Documents/DEVELOPMENT_GUIDE.md)
- [Technical Architecture](Documents/TECHNICAL_ARCHITECTURE.md)
- [Quick Reference](Documents/QUICK_REFERENCE.md)
- [Network Access Guide](Documents/NETWORK_ACCESS.md)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👥 Team

- **Principal Investigator**: Dr. Sarah Johnson
- **Co-Principal Investigator**: Prof. Michael Chen
- **Research Associates**: Dr. Emily Rodriguez, Dr. James Wilson
- **Research Assistant**: Dr. Lisa Thompson

## 📞 Contact

For questions or support, please contact:
- Email: research@university.edu
- Website: [Research Project Website](http://localhost:3000)

---

**Built with ❤️ for Research Excellence**