import React from 'react';
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer
} from 'recharts';
import '../styles/RealtimeChart.css';

export default function RealtimeChart({ data }) {
  if (!data || data.length === 0) {
    return <div className="chart-placeholder">Waiting for data...</div>;
  }

  // Format data for Recharts (remove timestamp, use index)
  const chartData = data.map((item, index) => ({
    time: index,
    powerOutput: parseFloat(item.powerOutput?.toFixed(2) || 0),
    boilerTemp: parseFloat(item.boilerTemp?.toFixed(2) || 0),
    steamPressure: parseFloat(item.steamPressure?.toFixed(2) || 0),
    turbineSpeed: parseFloat((item.turbineSpeed / 100)?.toFixed(2) || 0) // Scale down for visibility
  }));

  return (
    <div className="chart-container">
      <div className="chart-wrapper">
        <h3>Power Output & Temperature Trend</h3>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#444" />
            <XAxis 
              dataKey="time" 
              stroke="#888"
              tick={{ fontSize: 12 }}
            />
            <YAxis 
              stroke="#888"
              tick={{ fontSize: 12 }}
            />
            <Tooltip 
              contentStyle={{
                backgroundColor: '#1a1a2e',
                border: '1px solid #16213e',
                borderRadius: '8px',
                color: '#fff'
              }}
            />
            <Legend />
            <Line
              type="monotone"
              dataKey="powerOutput"
              stroke="#00ff00"
              dot={false}
              name="Power Output (MW)"
              strokeWidth={2}
            />
            <Line
              type="monotone"
              dataKey="boilerTemp"
              stroke="#ff6b6b"
              dot={false}
              name="Boiler Temp (°C)"
              strokeWidth={2}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="chart-wrapper">
        <h3>Steam Pressure & Turbine Speed</h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#444" />
            <XAxis 
              dataKey="time" 
              stroke="#888"
              tick={{ fontSize: 12 }}
            />
            <YAxis 
              stroke="#888"
              tick={{ fontSize: 12 }}
            />
            <Tooltip 
              contentStyle={{
                backgroundColor: '#1a1a2e',
                border: '1px solid #16213e',
                borderRadius: '8px',
                color: '#fff'
              }}
            />
            <Legend />
            <Bar
              dataKey="steamPressure"
              fill="#4ecdc4"
              name="Steam Pressure (bar)"
            />
            <Bar
              dataKey="turbineSpeed"
              fill="#ffd93d"
              name="Turbine Speed (RPM/100)"
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
