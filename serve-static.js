const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Serve static files from the 'out' directory
app.use(express.static(path.join(__dirname, 'out')));

// Handle client-side routing - serve index.html for all routes
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'out', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`🚀 Static website is running at http://localhost:${PORT}`);
  console.log(`📁 Serving files from: ${path.join(__dirname, 'out')}`);
  console.log(`🌐 Open your browser and visit: http://localhost:${PORT}`);
});





