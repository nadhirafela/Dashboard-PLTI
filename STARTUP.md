# PLTU Dashboard - Startup Guide

## Prerequisites Terpenuhi ✓
- ✓ Backend packages installed
- ✓ Frontend packages installed
- ✓ .env files configured
- ✓ All source files created

## Quick Start (2 Terminal Approach)

### Terminal 1: Backend Server
```bash
cd backend
npm start
```
Output yang diharapkan:
```
🚀 Server is running on port 5000
📊 PLTU Monitoring Dashboard Backend
🔄 Data simulator started - sending data every 2 seconds
```

### Terminal 2: Frontend Development Server
```bash
cd frontend
npm run dev
```
Output yang diharapkan:
```
  VITE v8.x.x  ready in XXX ms

  ➜  Local:   http://localhost:5173/
```

## Login Credentials
| Field | Value |
|-------|-------|
| Username | admin |
| Password | admin123 |

## Akses Aplikasi
1. Buka browser: **http://localhost:5173**
2. Login dengan credentials di atas
3. Dashboard akan menampilkan monitoring PLTU real-time

## Penjelasan Fitur

### 1. Login Page
- Dark mode modern UI
- Field validation
- Error handling
- Demo credentials displayed

### 2. Dashboard
Menampilkan:
- **Navbar**: Logo, connection status, username, logout button
- **Sidebar**: Menu navigation (collapsible)
- **Monitoring Cards**: 8 sensor cards dengan status indicator
  - Power Output (MW)
  - Boiler Temperature (°C)
  - Steam Pressure (bar)
  - Turbine Speed (RPM)
  - Generator Voltage (kV)
  - Coal Flow Rate (ton/h)
  - Water Level (%)
  - System Status

### 3. Real-time Charts
- Line chart untuk Power Output & Temperature
- Bar chart untuk Steam Pressure & Turbine Speed
- Update setiap 2 detik dari backend

### 4. Control Panel
3 tombol kontrol sistem:
- **Start System** (hijau)
- **Stop System** (oranye)
- **Emergency Shutdown** (merah)

### 5. Sensor Data Table
Tabel detail semua sensor dengan:
- Nama sensor
- Nilai saat ini
- Range min-max
- Status (OK / Out of Range)

## Data Flow

```
Backend (Node.js/Express)
    ↓
Data Simulator (Generate dummy data)
    ↓
Socket.IO (Real-time broadcast)
    ↓
Frontend (React)
    ↓
UI Components & Charts
```

## Status Sistem Logic

### Danger 🔴
- Power Output < 400 MW
- Boiler Temperature > 380°C
- Steam Pressure > 160 bar
- Water Level < 50%

### Warning ⚠️
- Power Output < 450 MW
- Boiler Temperature > 360°C
- Steam Pressure > 155 bar
- Water Level < 60%

### Normal ✓
- Semua parameter dalam range normal

## File Penting

### Backend
```
backend/
├── server.js                   # Entry point
├── config/dataSimulator.js     # Data generator logic
├── config/socketHandler.js     # Socket.IO listeners
├── routes/auth.js              # Auth endpoints
├── middleware/auth.js          # JWT verification
└── .env                         # Configuration
```

### Frontend  
```
frontend/
├── src/pages/Login.jsx         # Login page
├── src/pages/Dashboard.jsx     # Main dashboard
├── src/components/             # UI components
├── src/services/
│   ├── api.js                  # Axios config
│   └── socket.js               # Socket.IO client
├── src/contexts/AuthContext.jsx # Auth state
└── src/styles/                 # CSS files
```

## Customization

### 1. Ganti Data Range
Edit `backend/config/dataSimulator.js`:
```javascript
const currentData = {
  powerOutput: 500,        // Change base value
  boilerTemp: 350,         // ...
  // ...
};

function generateRandomVariation(baseValue, variance = 0.05) {
  // Adjust variance percentage (0.05 = 5%)
}
```

### 2. Ganti Update Frequency
Edit `backend/config/dataSimulator.js`:
```javascript
setInterval(() => {
  // ...
}, 2000); // Change to desired interval (milliseconds)
```

### 3. Ganti Dummy User
Edit `backend/routes/auth.js`:
```javascript
const DEMO_USER = {
  id: 1,
  username: 'admin',      // Change username
  password: 'admin123'    // Change password
};
```

### 4. Ubah Port
Edit `backend/.env`:
```
PORT=5000  # Change to desired port
```

Update `frontend/src/services/socket.js`:
```javascript
const SOCKET_URL = 'http://localhost:5000'; // Update port
```

## Troubleshooting

### ❌ "Cannot GET /api/health"
**Solusi**: Backend belum running
- Jalankan `npm start` di terminal backend
- Verify port 5000 tidak dipakai aplikasi lain

### ❌ CORS Error
**Solusi**: Update backend/.env
```
CORS_ORIGIN=http://localhost:5173
```

### ❌ Socket Connection Failed
**Solusi**: Verify Socket.IO configuration
```javascript
// frontend/src/services/socket.js
const SOCKET_URL = 'http://localhost:5000';
```

### ❌ Login Gagal
**Solusi**: Verify credentials
- Username: **admin**
- Password: **admin123**

### ❌ Blank Dashboard
**Solusi**: Buka browser console (F12)
- Check untuk errors
- Verify connection status indicator

## Development Mode

### Frontend dengan Nodemon (auto-reload)
```bash
cd backend
npm run dev
```

### Build Frontend untuk Production
```bash
cd frontend
npm run build
npm run preview  # Preview build
```

## Architecture Overview

```
┌─────────────────────────────────────────────────────┐
│                    Browser                          │
│  ┌─────────────────────────────────────────────┐   │
│  │         React Frontend (Vite)               │   │
│  │  ┌──────────────────────────────────────┐   │   │
│  │  │  Pages:                              │   │   │
│  │  │  - Login (JWT Auth)                  │   │   │
│  │  │  - Dashboard (Real-time Monitor)     │   │   │
│  │  └──────────────────────────────────────┘   │   │
│  │  ┌──────────────────────────────────────┐   │   │
│  │  │  Components:                         │   │   │
│  │  │  - Navbar, Sidebar, Cards            │   │   │
│  │  │  - RealtimeChart, SensorTable        │   │   │
│  │  │  - ControlPanel                      │   │   │
│  │  └──────────────────────────────────────┘   │   │
│  └─────────────────────────────────────────────┘   │
│  HTTP Requests + Socket.IO Connection              │
└─────────────────────────────────────────────────────┘
           │                              │
           ▼ POST /api/auth/login         ▼ io.connect()
┌─────────────────────────────────────────────────────┐
│          Node.js Express Server                    │
│  ┌─────────────────────────────────────────────┐   │
│  │  Routes:                                    │   │
│  │  - POST /api/auth/login (JWT generation)   │   │
│  │  - GET /api/auth/verify (JWT validation)   │   │
│  │  - POST /api/auth/logout                   │   │
│  └─────────────────────────────────────────────┘   │
│  ┌─────────────────────────────────────────────┐   │
│  │  Socket.IO Server:                          │   │
│  │  - emit: sensor-data (every 2 sec)          │   │
│  │  - listen: control-command                  │   │
│  └─────────────────────────────────────────────┘   │
│  ┌─────────────────────────────────────────────┐   │
│  │  Data Simulator:                            │   │
│  │  - Generate realistic dummy data            │   │
│  │  - Determine system status                  │   │
│  └─────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────┘
```

## Testing Checklist

- [ ] Backend start successfully
- [ ] Frontend start successfully  
- [ ] Can access http://localhost:5173
- [ ] Can login with admin/admin123
- [ ] Dashboard loads with sensor data
- [ ] Charts update in real-time (every 2 seconds)
- [ ] Sidebar toggle works
- [ ] Control buttons functional
- [ ] Logout works and redirects to login
- [ ] Can login again after logout
- [ ] Connection status shows "Connected"

## Performance Notes

- Frontend: Vite dev server with HMR (Hot Module Replacement)
- Backend: Express.js lightweight framework
- Socket.IO: Efficient WebSocket communication
- Data Update: Every 2 seconds (configurable)
- Memory: Minimal - data simulator keeps last 20 points for charting

## Next Steps (Future Enhancements)

1. **Database**: Integrate with PostgreSQL/MongoDB
2. **Real MQTT**: Connect to actual MQTT broker
3. **User Management**: Multi-user authentication
4. **Historical Data**: Store and retrieve historical logs
5. **Alerts**: Email/SMS notifications on critical status
6. **Export**: Generate PDF/CSV reports
7. **Mobile**: Mobile responsive improvements
8. **Analytics**: Advanced analytics and predictions

---

**Ready to Monitor Your PLTU! 🚀⚡**

For issues or questions, check the main README.md file.
