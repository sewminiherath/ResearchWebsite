# 🌐 Network Access Guide

This guide explains how to run your Research Project website on any IP address so it can be accessed from other devices on your network or from external networks.

## 🚀 Quick Start

### Option 1: Using the Network Script (Recommended)
```bash
npm run dev:network
```

### Option 2: Using the Batch File (Windows)
Double-click `start-network.bat`

### Option 3: Manual Setup
```bash
# Terminal 1 - Backend
cd backend
npm run dev

# Terminal 2 - Frontend  
npx next dev -H 0.0.0.0 -p 3000
```

## 📡 Network Configuration

### Local Network Access
- **Frontend**: `http://YOUR_IP:3000`
- **Backend**: `http://YOUR_IP:3001`
- **Admin Panel**: `http://YOUR_IP:3000/admin`

### Finding Your IP Address

#### Windows:
```cmd
ipconfig
```
Look for "IPv4 Address" under your network adapter.

#### Mac/Linux:
```bash
ifconfig
# or
ip addr show
```

#### Common IP Ranges:
- **Home Network**: 192.168.1.x or 192.168.0.x
- **Office Network**: 10.0.0.x or 172.16.x.x

## 🔧 Configuration Changes Made

### 1. Next.js Configuration (`next.config.mjs`)
- Added CORS headers for cross-origin requests
- Configured for network access
- Enabled external package support

### 2. Backend CORS (`backend/src/index.ts`)
- Changed from specific origin to allow all origins
- Added comprehensive CORS headers
- Enabled all HTTP methods

### 3. Network Scripts
- `start-network.js` - Cross-platform Node.js script
- `start-network.bat` - Windows batch file
- `package.json` - Added `dev:network` script

## 📱 Accessing from Different Devices

### Same Network (WiFi/LAN)
1. **Find your computer's IP address**
2. **Share the URL**: `http://YOUR_IP:3000`
3. **Access from any device** on the same network

### Mobile Devices
- **iPhone/Android**: Open browser and go to `http://YOUR_IP:3000`
- **Tablets**: Same as mobile devices
- **Other Computers**: Any web browser

### External Network Access
For access from outside your local network, you'll need:

#### Option 1: Port Forwarding (Router)
1. **Access router admin panel** (usually 192.168.1.1)
2. **Set up port forwarding**:
   - Port 3000 → Your computer's IP
   - Port 3001 → Your computer's IP
3. **Use your public IP**: `http://YOUR_PUBLIC_IP:3000`

#### Option 2: Cloud Deployment
- **Vercel**: `vercel deploy`
- **Netlify**: Connect GitHub repository
- **Heroku**: Deploy with Procfile

## 🔒 Security Considerations

### Development Mode (Current Setup)
- ✅ **Local Network**: Safe for development
- ⚠️ **Public Access**: Not recommended without authentication
- ⚠️ **Production**: Use proper security measures

### Production Security
- Use HTTPS with SSL certificates
- Implement proper authentication
- Set up firewall rules
- Use environment variables for sensitive data

## 🛠️ Troubleshooting

### Common Issues

#### 1. "Cannot access from other devices"
- **Check firewall**: Allow ports 3000 and 3001
- **Verify IP address**: Make sure you're using the correct IP
- **Network connectivity**: Ensure devices are on same network

#### 2. "CORS errors"
- **Backend running**: Make sure backend is running on port 3001
- **CORS configuration**: Check backend CORS settings
- **Network access**: Verify both servers are accessible

#### 3. "Connection refused"
- **Port availability**: Check if ports 3000/3001 are free
- **Server status**: Verify both frontend and backend are running
- **IP binding**: Ensure servers are bound to 0.0.0.0

### Firewall Configuration

#### Windows:
```cmd
# Allow ports through Windows Firewall
netsh advfirewall firewall add rule name="Next.js Dev" dir=in action=allow protocol=TCP localport=3000
netsh advfirewall firewall add rule name="Backend API" dir=in action=allow protocol=TCP localport=3001
```

#### Mac:
```bash
# Allow ports through macOS Firewall
sudo pfctl -f /etc/pf.conf
```

#### Linux:
```bash
# Allow ports through iptables
sudo iptables -A INPUT -p tcp --dport 3000 -j ACCEPT
sudo iptables -A INPUT -p tcp --dport 3001 -j ACCEPT
```

## 📊 Network Testing

### Test Local Access
```bash
# Test backend
curl http://localhost:3001/api/health

# Test frontend
curl http://localhost:3000
```

### Test Network Access
```bash
# Replace YOUR_IP with your actual IP
curl http://YOUR_IP:3001/api/health
curl http://YOUR_IP:3000
```

## 🎯 Best Practices

### Development
- Use the network script for easy setup
- Test on multiple devices
- Keep both servers running
- Monitor console for errors

### Production
- Use proper hosting services
- Implement SSL/HTTPS
- Set up monitoring
- Use environment variables
- Implement proper authentication

## 📞 Support

If you encounter issues:
1. **Check console logs** for error messages
2. **Verify network connectivity** between devices
3. **Test with different browsers**
4. **Check firewall settings**
5. **Restart both servers**

---

**Happy networking! 🌐**
