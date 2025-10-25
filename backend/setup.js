#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

console.log('🚀 Setting up Research Project Backend...\n');

// Check if Node.js is installed
try {
  const nodeVersion = execSync('node --version', { encoding: 'utf8' });
  console.log(`✅ Node.js version: ${nodeVersion.trim()}`);
} catch (error) {
  console.error('❌ Node.js is not installed. Please install Node.js first.');
  process.exit(1);
}

// Check if npm is installed
try {
  const npmVersion = execSync('npm --version', { encoding: 'utf8' });
  console.log(`✅ npm version: ${npmVersion.trim()}`);
} catch (error) {
  console.error('❌ npm is not installed. Please install npm first.');
  process.exit(1);
}

// Create .env file if it doesn't exist
const envPath = path.join(__dirname, '.env');
const envExamplePath = path.join(__dirname, 'env.example');

if (!fs.existsSync(envPath)) {
  if (fs.existsSync(envExamplePath)) {
    fs.copyFileSync(envExamplePath, envPath);
    console.log('✅ Created .env file from env.example');
  } else {
    // Create basic .env file
    const envContent = `# Server Configuration
PORT=3001
NODE_ENV=development

# Database
DATABASE_URL=./database.sqlite

# JWT Configuration
JWT_SECRET=${generateRandomString(32)}
JWT_EXPIRES_IN=7d

# File Upload
MAX_FILE_SIZE=10485760
UPLOAD_PATH=./uploads

# CORS
FRONTEND_URL=http://localhost:3000`;
    
    fs.writeFileSync(envPath, envContent);
    console.log('✅ Created .env file with default configuration');
  }
} else {
  console.log('✅ .env file already exists');
}

// Create upload directories
const uploadDirs = [
  'uploads',
  'uploads/documents',
  'uploads/presentations',
  'uploads/thumbnails'
];

uploadDirs.forEach(dir => {
  const dirPath = path.join(__dirname, dir);
  if (!fs.existsSync(dirPath)) {
    fs.mkdirSync(dirPath, { recursive: true });
    console.log(`✅ Created directory: ${dir}`);
  }
});

// Install dependencies
console.log('\n📦 Installing dependencies...');
try {
  execSync('npm install', { stdio: 'inherit' });
  console.log('✅ Dependencies installed successfully');
} catch (error) {
  console.error('❌ Failed to install dependencies:', error.message);
  process.exit(1);
}

// Run database migrations
console.log('\n🗄️ Setting up database...');
try {
  execSync('npm run db:migrate', { stdio: 'inherit' });
  console.log('✅ Database migrations completed');
  
  // Create team members table
  console.log('👥 Creating team members table...');
  const teamMembersSQL = fs.readFileSync('./src/database/migrations/002_team_members.sql', 'utf8');
  execSync(`node -e "const { db } = require('./src/database/config'); db.raw(\`${teamMembersSQL}\`).then(() => console.log('Team members table created')).catch(console.error);"`, { stdio: 'inherit' });
  console.log('✅ Team members table created');

  // Add type and size columns to presentations table
  console.log('📋 Adding type and size columns to presentations table...');
  try {
    execSync(`node -e "const { db } = require('./src/database/config'); db.raw('ALTER TABLE presentations ADD COLUMN type VARCHAR(10)').then(() => console.log('Type column added')).catch(err => console.log('Type column already exists or error:', err.message));"`, { stdio: 'inherit' });
    execSync(`node -e "const { db } = require('./src/database/config'); db.raw('ALTER TABLE presentations ADD COLUMN size VARCHAR(20)').then(() => console.log('Size column added')).catch(err => console.log('Size column already exists or error:', err.message));"`, { stdio: 'inherit' });
    console.log('✅ Presentations table updated');
  } catch (error) {
    console.log('⚠️  Could not update presentations table:', error.message);
  }
} catch (error) {
  console.error('❌ Database migration failed:', error.message);
  process.exit(1);
}

// Seed database
console.log('\n🌱 Seeding database...');
try {
  execSync('npm run db:seed', { stdio: 'inherit' });
  console.log('✅ Database seeded successfully');
} catch (error) {
  console.error('❌ Database seeding failed:', error.message);
  process.exit(1);
}

console.log('\n🎉 Backend setup completed successfully!');
console.log('\n📋 Next steps:');
console.log('1. Start the development server: npm run dev');
console.log('2. The API will be available at http://localhost:3001');
console.log('3. Default admin credentials:');
console.log('   - Username: admin');
console.log('   - Password: admin123');
console.log('\n📚 For more information, see README.md');

function generateRandomString(length) {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
  let result = '';
  for (let i = 0; i < length; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
}
