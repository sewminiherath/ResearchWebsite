const { spawn } = require('child_process');
const path = require('path');

console.log('🚀 Starting Research Project Website for Network Access...\n');

// Get the local IP address
const os = require('os');
const networkInterfaces = os.networkInterfaces();
let localIP = 'localhost';

for (const interfaceName in networkInterfaces) {
  const interfaces = networkInterfaces[interfaceName];
  for (const iface of interfaces) {
    if (iface.family === 'IPv4' && !iface.internal) {
      localIP = iface.address;
      break;
    }
  }
  if (localIP !== 'localhost') break;
}

console.log('📡 Network Configuration:');
console.log(`   Frontend: http://${localIP}:3000`);
console.log(`   Backend:  http://${localIP}:3001`);
console.log(`   Admin:    http://${localIP}:3000/admin`);
console.log('');

// Start backend
console.log('🔧 Starting Backend Server...');
const backend = spawn('npm', ['run', 'dev'], {
  cwd: path.join(__dirname, 'backend'),
  stdio: 'inherit',
  shell: true
});

backend.on('error', (err) => {
  console.error('❌ Backend Error:', err);
});

// Wait a moment for backend to start
setTimeout(() => {
  console.log('🌐 Starting Frontend Server...');
  
  // Start frontend with hostname binding
  const frontend = spawn('npx', ['next', 'dev', '-H', '0.0.0.0', '-p', '3000'], {
    cwd: __dirname,
    stdio: 'inherit',
    shell: true,
    env: {
      ...process.env,
      NEXT_PUBLIC_BACKEND_URL: `http://${localIP}:3001`
    }
  });

  frontend.on('error', (err) => {
    console.error('❌ Frontend Error:', err);
  });

  // Handle process termination
  process.on('SIGINT', () => {
    console.log('\n🛑 Shutting down servers...');
    backend.kill();
    frontend.kill();
    process.exit(0);
  });

}, 3000);

console.log('✅ Servers starting...');
console.log('📱 Access your website from any device on the network!');
console.log('🔗 Share this URL: http://' + localIP + ':3000');
console.log('');
console.log('Press Ctrl+C to stop both servers');
