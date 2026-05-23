# Quick Reference - PLTU Monitoring Dashboard

## URLs
- **Frontend**: http://localhost:5173
- **Backend API**: http://localhost:5000/api
- **WebSocket**: ws://localhost:5000

## Commands

### Start Everything (Windows)
```bash
start.bat
```

### Start Everything (macOS/Linux)
```bash
chmod +x start.sh
./start.sh
```

### Start Backend Only
```bash
cd backend
npm start        # Production mode
npm run dev      # Development mode with nodemon
```

### Start Frontend Only
```bash
cd frontend
npm run dev      # Development server
npm run build    # Build for production
npm run preview  # Preview production build
```

## Default Credentials
| Field | Value |
|-------|-------|
| **Username** | admin |
| **Password** | admin123 |

## API Endpoints

### Authentication
```
POST   /api/auth/login        - Login
GET    /api/auth/verify       - Verify token
POST   /api/auth/logout       - Logout
```

### Health
```
GET    /api/health            - Backend status
```

## Socket.IO Events

### Server → Client
```javascript
'sensor-data'      // Real-time sensor data
'system-response'  // Control command response
```

### Client → Server
```javascript
'control-command'  // Send control action
```

## Sensor Parameters

| Sensor | Unit | Normal Range | Warning | Danger |
|--------|------|------|---------|--------|
| Power Output | MW | 450-600 | <450 | <400 |
| Boiler Temp | °C | <360 | 360-380 | >380 |
| Steam Pressure | bar | <155 | 155-160 | >160 |
| Turbine Speed | RPM | 2700-3300 | - | - |
| Generator Voltage | kV | 18-22 | - | - |
| Coal Flow Rate | ton/h | 30-60 | - | - |
| Water Level | % | 60-90 | <60 | <50 |

## Control Commands

```javascript
// Start System
{ action: 'START_SYSTEM' }

// Stop System  
{ action: 'STOP_SYSTEM' }

// Emergency Shutdown
{ action: 'EMERGENCY_SHUTDOWN' }
```

## Environment Variables

### Backend (.env)
```
PORT=5000
CORS_ORIGIN=http://localhost:5173
JWT_SECRET=your_jwt_secret_key_monitoring_pltu_dashboard_2024
NODE_ENV=development
```

### Frontend (.env)
```
VITE_API_URL=http://localhost:5000/api
VITE_SOCKET_URL=http://localhost:5000
```

## File Structure
```
monitoring-pltu-dashboard/
├── backend/                    # Node.js/Express API
│   ├── config/                 # Configuration modules
│   ├── middleware/             # Auth middleware
│   ├── routes/                 # API routes
│   ├── server.js              # Main entry point
│   ├── package.json
│   └── .env
│
├── frontend/                   # React/Vite UI
│   ├── src/
│   │   ├── components/        # React components
│   │   ├── pages/             # Page components
│   │   ├── services/          # API & Socket clients
│   │   ├── contexts/          # React context
│   │   ├── styles/            # CSS files
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── index.html
│   ├── package.json
│   └── .env
│
├── README.md                   # Full documentation
├── STARTUP.md                  # Detailed startup guide
├── QUICK_REFERENCE.md         # This file
├── start.bat                   # Windows startup script
└── start.sh                    # Linux/macOS startup script
```

## Troubleshooting

### Port Already in Use
```bash
# Windows - Find process on port 5000
netstat -ano | findstr :5000

# Kill process
taskkill /PID <PID> /F

# macOS/Linux
lsof -i :5000
kill -9 <PID>
```

### Dependencies Issue
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
```

### CORS Error
Check `backend/.env`:
```
CORS_ORIGIN=http://localhost:5173
```

### Connection Timeout
- Verify backend is running
- Check firewall settings
- Verify localhost DNS resolution

## Performance Tips

- Close unnecessary browser tabs
- Use Firefox/Chrome for best performance
- Ensure backend port 5000 is available
- Check network latency in DevTools

## Useful Dev Tools

- **Chrome DevTools** - Network/Console debugging
- **Postman** - Test API endpoints
- **Socket.IO Debug** - `localStorage.debug = '*'`
- **React DevTools** - Browser extension

## Development Server Details

### Frontend (Vite)
- HMR (Hot Module Replacement) enabled
- Fast refresh on save
- Automatic dependency optimization
- Dev server: http://localhost:5173

### Backend (Express)
- Nodemon for auto-reload
- CORS enabled
- Socket.IO WebSocket support
- API server: http://localhost:5000

## Next Steps
1. Review STARTUP.md for detailed setup
2. Check README.md for full documentation
3. Run with `start.bat` (Windows) or `./start.sh` (macOS/Linux)
4. Login with admin/admin123
5. Start monitoring!

---
**Last Updated**: May 2024  
**Status**: Production Ready ✓
