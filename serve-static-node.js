#!/usr/bin/env node
/**
 * Simple Node.js HTTP server to serve static files
 * No external dependencies required - uses built-in modules
 */

const http = require('http');
const fs = require('fs');
const path = require('path');
const url = require('url');

const PORT = 3000;
const DIRECTORY = 'out';

// MIME types for different file extensions
const mimeTypes = {
  '.html': 'text/html',
  '.js': 'text/javascript',
  '.css': 'text/css',
  '.json': 'application/json',
  '.png': 'image/png',
  '.jpg': 'image/jpg',
  '.jpeg': 'image/jpeg',
  '.gif': 'image/gif',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.pdf': 'application/pdf',
  '.pptx': 'application/vnd.openxmlformats-officedocument.presentationml.presentation',
  '.docx': 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  '.txt': 'text/plain'
};

function getMimeType(filePath) {
  const ext = path.extname(filePath).toLowerCase();
  return mimeTypes[ext] || 'application/octet-stream';
}

function serveFile(filePath, res) {
  fs.readFile(filePath, (err, data) => {
    if (err) {
      res.writeHead(404, { 'Content-Type': 'text/plain' });
      res.end('File not found');
      return;
    }
    
    const mimeType = getMimeType(filePath);
    res.writeHead(200, { 'Content-Type': mimeType });
    res.end(data);
  });
}

function handleRequest(req, res) {
  const parsedUrl = url.parse(req.url);
  let pathname = parsedUrl.pathname;
  
  // Remove leading slash
  if (pathname.startsWith('/')) {
    pathname = pathname.substring(1);
  }
  
  // Default to index.html for root or empty path
  if (pathname === '' || pathname === '/') {
    pathname = 'index.html';
  }
  
  // Handle directory requests - add index.html
  if (pathname.endsWith('/')) {
    pathname += 'index.html';
  }
  
  const filePath = path.join(DIRECTORY, pathname);
  
  // Check if file exists
  fs.access(filePath, fs.constants.F_OK, (err) => {
    if (err) {
      // Try serving index.html for SPA routing
      const indexPath = path.join(DIRECTORY, 'index.html');
      fs.access(indexPath, fs.constants.F_OK, (indexErr) => {
        if (indexErr) {
          res.writeHead(404, { 'Content-Type': 'text/plain' });
          res.end('File not found');
        } else {
          serveFile(indexPath, res);
        }
      });
    } else {
      serveFile(filePath, res);
    }
  });
}

// Check if out directory exists
if (!fs.existsSync(DIRECTORY)) {
  console.log(`❌ Error: '${DIRECTORY}' directory not found!`);
  console.log('Please run "npm run build" first to generate the static files.');
  process.exit(1);
}

// Create server
const server = http.createServer(handleRequest);

server.listen(PORT, () => {
  console.log(`🚀 Static website is running at http://localhost:${PORT}`);
  console.log(`📁 Serving files from: ${path.resolve(DIRECTORY)}`);
  console.log(`🌐 Open your browser and visit: http://localhost:${PORT}`);
  console.log('Press Ctrl+C to stop the server');
});

// Handle server errors
server.on('error', (err) => {
  if (err.code === 'EADDRINUSE') {
    console.log(`❌ Error: Port ${PORT} is already in use!`);
    console.log('Please stop any other servers running on this port.');
  } else {
    console.log(`❌ Error: ${err.message}`);
  }
  process.exit(1);
});

// Handle graceful shutdown
process.on('SIGINT', () => {
  console.log('\n👋 Server stopped!');
  server.close(() => {
    process.exit(0);
  });
});





