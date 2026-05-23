# PLTU Monitoring Dashboard

Dashboard monitoring PLTU (Pembangkit Listrik Tenaga Uap) real-time berbasis web dengan React Vite (frontend) dan Node.js Express (backend).

## Fitur Utama

- **Login System**: Autentikasi menggunakan JWT dengan dummy user (admin/admin123)
- **Real-time Monitoring**: Monitoring data PLTU dengan update setiap 2 detik via Socket.IO
- **Dashboard Modern**: UI dark mode dengan desain modern dan responsif
- **Sensor Data**: 8 parameter sensor monitoring:
  - Power Output (MW)
  - Boiler Temperature (°C)
  - Steam Pressure (bar)
  - Turbine Speed (RPM)
  - Generator Voltage (kV)
  - Coal Flow Rate (ton/hour)
  - Water Level (%)
  - System Status (Normal, Warning, Danger)
- **Real-time Charts**: Grafik monitoring menggunakan Recharts
- **Control Panel**: Tombol control sistem (Start, Stop, Emergency Shutdown)
- **Sensor Table**: Tabel detail sensor dengan status
- **Connection Status**: Indicator status koneksi ke backend

## Tech Stack

### Frontend
- React 19+
- Vite (Build tool)
- React Router DOM (Routing)
- Axios (HTTP Client)
- Socket.IO Client (Real-time communication)
- Recharts (Data visualization)
- Lucide React (Icons)

### Backend
- Node.js
- Express.js
- Socket.IO (WebSocket)
- JWT (Authentication)
- dotenv (Environment variables)

## Struktur Folder

```
monitoring-pltu-dashboard/
├── backend/
│   ├── config/
│   │   ├── dataSimulator.js      (Data generator)
│   │   └── socketHandler.js       (Socket.IO handler)
│   ├── middleware/
│   │   └── auth.js                (JWT verification)
│   ├── routes/
│   │   └── auth.js                (Auth endpoints)
│   ├── server.js                  (Main server file)
│   ├── package.json
│   ├── .env                        (Environment variables)
│   └── .gitignore
│
└── frontend/
    ├── src/
    │   ├── components/
    │   │   ├── Navbar.jsx
    │   │   ├── Sidebar.jsx
    │   │   ├── MonitoringCard.jsx
    │   │   ├── RealtimeChart.jsx
    │   │   ├── SensorTable.jsx
    │   │   └── ControlPanel.jsx
    │   ├── contexts/
    │   │   └── AuthContext.jsx
    │   ├── pages/
    │   │   ├── Login.jsx
    │   │   └── Dashboard.jsx
    │   ├── services/
    │   │   ├── api.js
    │   │   └── socket.js
    │   ├── styles/
    │   │   ├── Login.css
    │   │   ├── Dashboard.css
    │   │   ├── Navbar.css
    │   │   ├── Sidebar.css
    │   │   ├── MonitoringCard.css
    │   │   ├── RealtimeChart.css
    │   │   ├── SensorTable.css
    │   │   └── ControlPanel.css
    │   ├── App.jsx
    │   ├── App.css
    │   ├── index.css
    │   └── main.jsx
    ├── index.html
    ├── vite.config.js
    ├── package.json
    ├── .env
    └── .gitignore
```

## Quick Start

### Prerequisites
- Node.js 16+ dan npm/yarn

### Installation & Running

#### 1. Backend Setup

```bash
# Navigate to backend folder
cd backend

# Install dependencies
npm install

# Start backend server
npm start
# atau untuk development dengan hot reload
npm run dev
```

Backend akan berjalan di `http://localhost:5000`

#### 2. Frontend Setup (Terminal baru)

```bash
# Navigate to frontend folder
cd frontend

# Install dependencies
npm install

# Start development server
npm run dev
```

Frontend akan berjalan di `http://localhost:5173`

### Login Credentials

- **Username**: admin
- **Password**: admin123

## Cara Menggunakan

1. **Open Browser**: Buka `http://localhost:5173`
2. **Login**: Gunakan credentials di atas (admin/admin123)
3. **Monitor**: Dashboard akan menampilkan data sensor real-time
4. **Control**: Gunakan Control Panel untuk menjalankan perintah sistem
5. **Logout**: Klik tombol Logout untuk keluar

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

## API Endpoints

### Authentication
- `POST /api/auth/login` - Login dengan username/password
- `GET /api/auth/verify` - Verify JWT token
- `POST /api/auth/logout` - Logout

### Health Check
- `GET /api/health` - Check backend status

## Socket.IO Events

### From Server
- `sensor-data` - Real-time sensor data (setiap 2 detik)
- `system-response` - Response dari control command

### From Client
- `control-command` - Send control command (START_SYSTEM, STOP_SYSTEM, EMERGENCY_SHUTDOWN)

## Data Simulator

Backend menggunakan data simulator untuk menghasilkan data dummy yang realistis. Data sensor akan berfluktuasi dalam range yang reasonable untuk simulasi PLTU yang beroperasi.

### Logika Status Sistem
- **Danger**: Power < 400 MW, Boiler > 380°C, Steam > 160 bar, Water < 50%
- **Warning**: Power < 450 MW, Boiler > 360°C, Steam > 155 bar, Water < 60%
- **Normal**: Selain kondisi di atas

## Troubleshooting

### Connection Error: Cannot connect to server
- Pastikan backend sudah running di port 5000
- Check firewall settings
- Verify CORS_ORIGIN di backend .env

### CORS Error
- Update CORS_ORIGIN di backend/.env dengan frontend URL yang benar

### Token Expired
- Logout dan login kembali
- Token berlaku 24 jam

## Development Tips

- Modifikasi data simulator di `backend/config/dataSimulator.js` untuk customize data range
- Update status logic di function `getSystemStatus()`
- Customize UI colors di CSS files atau di root CSS variables
- Add more sensor parameters sesuai kebutuhan

## Future Enhancements

- [ ] Database integration (PostgreSQL/MongoDB)
- [ ] Real MQTT integration
- [ ] User management dan multi-user
- [ ] Historical data logging
- [ ] Export reports (PDF/CSV)
- [ ] Mobile responsive design improvements
- [ ] Dark/Light mode toggle
- [ ] Alert notifications
- [ ] Advanced analytics

## License

ISC

## Support

Untuk pertanyaan atau issues, silakan buat issue di repository ini.

---

**Status**: Production Ready  
**Last Updated**: May 2024
