import React from 'react';
import '../styles/SensorTable.css';

export default function SensorTable({ data }) {
  if (!data) return null;

  const sensors = [
    {
      name: 'Power Output',
      value: data.powerOutput?.toFixed(2) || '-',
      unit: 'MW',
      min: 400,
      max: 600,
      icon: '⚡'
    },
    {
      name: 'Boiler Temperature',
      value: data.boilerTemp?.toFixed(2) || '-',
      unit: '°C',
      min: 300,
      max: 380,
      icon: '🔥'
    },
    {
      name: 'Steam Pressure',
      value: data.steamPressure?.toFixed(2) || '-',
      unit: 'bar',
      min: 140,
      max: 160,
      icon: '💨'
    },
    {
      name: 'Turbine Speed',
      value: data.turbineSpeed?.toFixed(0) || '-',
      unit: 'RPM',
      min: 2700,
      max: 3300,
      icon: '⚙️'
    },
    {
      name: 'Generator Voltage',
      value: data.generatorVoltage?.toFixed(2) || '-',
      unit: 'kV',
      min: 18,
      max: 22,
      icon: '🔌'
    },
    {
      name: 'Coal Flow Rate',
      value: data.coalFlowRate?.toFixed(2) || '-',
      unit: 'ton/h',
      min: 30,
      max: 60,
      icon: '🪨'
    },
    {
      name: 'Water Level',
      value: data.waterLevel?.toFixed(2) || '-',
      unit: '%',
      min: 50,
      max: 90,
      icon: '💧'
    }
  ];

  const getStatusClass = (value, min, max) => {
    const numValue = parseFloat(value);
    if (numValue < min || numValue > max) {
      return 'out-of-range';
    }
    return 'normal';
  };

  return (
    <div className="sensor-table-container">
      <table className="sensor-table">
        <thead>
          <tr>
            <th>Sensor</th>
            <th>Current Value</th>
            <th>Range</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {sensors.map((sensor, index) => (
            <tr key={index} className={`table-row ${getStatusClass(sensor.value, sensor.min, sensor.max)}`}>
              <td className="sensor-name">
                <span className="sensor-icon">{sensor.icon}</span>
                <span>{sensor.name}</span>
              </td>
              <td className="sensor-value">
                <strong>{sensor.value}</strong> {sensor.unit}
              </td>
              <td className="sensor-range">
                {sensor.min} - {sensor.max} {sensor.unit}
              </td>
              <td className="sensor-status">
                <span className={`status-dot ${getStatusClass(sensor.value, sensor.min, sensor.max)}`}></span>
                {getStatusClass(sensor.value, sensor.min, sensor.max) === 'normal' ? 'OK' : 'Out of Range'}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="table-footer">
        <p>
          <strong>Last Updated:</strong> {new Date(data.timestamp).toLocaleTimeString('id-ID')}
        </p>
      </div>
    </div>
  );
}
