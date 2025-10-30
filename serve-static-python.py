#!/usr/bin/env python3
"""
Simple Python HTTP server to serve static files
Works with Python 3.x
"""

import http.server
import socketserver
import os
import sys
from pathlib import Path

# Configuration
PORT = 3000
DIRECTORY = "out"

def main():
    # Check if out directory exists
    if not os.path.exists(DIRECTORY):
        print(f"❌ Error: '{DIRECTORY}' directory not found!")
        print("Please run 'npm run build' first to generate the static files.")
        sys.exit(1)
    
    # Change to the out directory
    os.chdir(DIRECTORY)
    
    # Create server
    Handler = http.server.SimpleHTTPRequestHandler
    
    try:
        with socketserver.TCPServer(("", PORT), Handler) as httpd:
            print(f"🚀 Static website is running at http://localhost:{PORT}")
            print(f"📁 Serving files from: {os.path.abspath('.')}")
            print(f"🌐 Open your browser and visit: http://localhost:{PORT}")
            print("Press Ctrl+C to stop the server")
            httpd.serve_forever()
    except KeyboardInterrupt:
        print("\n👋 Server stopped!")
    except OSError as e:
        if e.errno == 10048:  # Port already in use on Windows
            print(f"❌ Error: Port {PORT} is already in use!")
            print("Please stop any other servers running on this port or change the PORT variable.")
        else:
            print(f"❌ Error: {e}")
        sys.exit(1)

if __name__ == "__main__":
    main()





