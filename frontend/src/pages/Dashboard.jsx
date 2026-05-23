import React, { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import MonitoringCard from '../components/MonitoringCard';
import RealtimeChart from '../components/RealtimeChart';
import SensorTable from '../components/SensorTable';
import ControlPanel from '../components/ControlPanel';
import { initSocket, onSensorData, removeSensorDataListener } from '../services/socket';
import '../styles/Dashboard.css';

export default function Dashboard() {
  const [sensorData, setSensorData] = useState(null);
  const [chartData, setChartData] = useState([]);
  const [isConnected, setIsConnected] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(true);

  useEffect(() => {
    // Initialize Socket.IO
    const socket = initSocket();
    setIsConnected(socket.connected);

    // Listen for sensor data
    onSensorData((data) => {
      setSensorData(data);
      
      // Keep only last 20 data points for chart
      setChartData((prev) => {
        const newData = [...prev, data];
        return newData.slice(-20);
      });
    });

    // Handle connection events
    socket.on('connect', () => setIsConnected(true));
    socket.on('disconnect', () => setIsConnected(false));

    // Cleanup
    return () => {
      removeSensorDataListener();
      socket.off('connect');
      socket.off('disconnect');
    };
  }, []);

  if (!sensorData) {
    return (
      <div className="dashboard">
        <Navbar />
        <div className="dashboard-container">
          <Sidebar isOpen={sidebarOpen} onToggle={setSidebarOpen} />
          <main className={`dashboard-content ${sidebarOpen ? 'sidebar-open' : 'sidebar-closed'}`}>
            <div className="loading">
              <div className="spinner"></div>
              <p>Loading sensor data...</p>
            </div>
          </main>
        </div>
      </div>
    );
  }

  return (
    <div className="dashboard">
      <Navbar connectionStatus={isConnected} />
      <div className="dashboard-container">
        <Sidebar isOpen={sidebarOpen} onToggle={setSidebarOpen} />
        <main className={`dashboard-content ${sidebarOpen ? 'sidebar-open' : 'sidebar-closed'}`}>
          <div className="dashboard-header">
            <h1>PLTU Monitoring Dashboard</h1>
            <p className="timestamp">{new Date(sensorData.timestamp).toLocaleString('id-ID')}</p>
          </div>

          {/* Monitoring Cards */}
          <div className="monitoring-grid">
            <MonitoringCard
              title="Power Output"
              value={sensorData.powerOutput.toFixed(2)}
              unit="MW"
              icon="⚡"
              status="normal"
            />
            <MonitoringCard
              title="Boiler Temperature"
              value={sensorData.boilerTemp.toFixed(2)}
              unit="°C"
              icon="🔥"
              status={sensorData.boilerTemp > 360 ? 'warning' : 'normal'}
            />
            <MonitoringCard
              title="Steam Pressure"
              value={sensorData.steamPressure.toFixed(2)}
              unit="bar"
              icon="💨"
              status={sensorData.steamPressure > 155 ? 'warning' : 'normal'}
            />
            <MonitoringCard
              title="Turbine Speed"
              value={sensorData.turbineSpeed.toFixed(0)}
              unit="RPM"
              icon="⚙️"
              status="normal"
            />
            <MonitoringCard
              title="Generator Voltage"
              value={sensorData.generatorVoltage.toFixed(2)}
              unit="kV"
              icon="🔌"
              status="normal"
            />
            <MonitoringCard
              title="Coal Flow Rate"
              value={sensorData.coalFlowRate.toFixed(2)}
              unit="ton/h"
              icon="🪨"
              status="normal"
            />
            <MonitoringCard
              title="Water Level"
              value={sensorData.waterLevel.toFixed(2)}
              unit="%"
              icon="💧"
              status={sensorData.waterLevel < 60 ? 'warning' : 'normal'}
            />
            <MonitoringCard
              title="System Status"
              value={sensorData.systemStatus}
              unit=""
              icon="🛡️"
              status={
                sensorData.systemStatus === 'Danger'
                  ? 'danger'
                  : sensorData.systemStatus === 'Warning'
                    ? 'warning'
                    : 'normal'
              }
            />
          </div>

          {/* Real-time Chart */}
          <div className="chart-section">
            <h2>Real-time Monitoring</h2>
            <RealtimeChart data={chartData} />
          </div>

          {/* Control Panel */}
          <div className="control-section">
            <ControlPanel />
          </div>

          {/* Sensor Data Table */}
          <div className="table-section">
            <h2>Sensor Data Details</h2>
            <SensorTable data={sensorData} />
          </div>
        </main>
      </div>
    </div>
  );
}
