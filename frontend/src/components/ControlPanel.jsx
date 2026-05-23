import React, { useState } from 'react';
import { sendControlCommand } from '../services/socket';
import '../styles/ControlPanel.css';

export default function ControlPanel() {
  const [lastCommand, setLastCommand] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleCommand = (action, label) => {
    setIsLoading(true);
    
    // Send command via Socket.IO
    sendControlCommand({
      action,
      timestamp: new Date().toISOString()
    });

    setLastCommand({
      action,
      label,
      time: new Date().toLocaleTimeString('id-ID')
    });

    // Simulate loading
    setTimeout(() => {
      setIsLoading(false);
    }, 1000);
  };

  return (
    <div className="control-panel">
      <div className="control-header">
        <h3>🎮 System Control Panel</h3>
        <p>Manage PLTU system operations</p>
      </div>

      <div className="control-buttons">
        <button
          className="control-btn btn-start"
          onClick={() => handleCommand('START_SYSTEM', 'Start System')}
          disabled={isLoading}
        >
          <span className="btn-icon">▶️</span>
          <span className="btn-text">Start System</span>
        </button>

        <button
          className="control-btn btn-stop"
          onClick={() => handleCommand('STOP_SYSTEM', 'Stop System')}
          disabled={isLoading}
        >
          <span className="btn-icon">⏹️</span>
          <span className="btn-text">Stop System</span>
        </button>

        <button
          className="control-btn btn-emergency"
          onClick={() => handleCommand('EMERGENCY_SHUTDOWN', 'Emergency Shutdown')}
          disabled={isLoading}
        >
          <span className="btn-icon">🚨</span>
          <span className="btn-text">Emergency Shutdown</span>
        </button>
      </div>

      {lastCommand && (
        <div className="command-status">
          <div className="status-header">
            <span className="status-title">Last Command Executed</span>
            <span className="status-time">{lastCommand.time}</span>
          </div>
          <div className="status-message">
            ✓ <strong>{lastCommand.label}</strong> - Successfully sent to system
          </div>
        </div>
      )}

      <div className="control-info">
        <h4>⚠️ Warning</h4>
        <ul>
          <li>Always ensure proper procedure before starting/stopping system</li>
          <li>Emergency Shutdown will immediately cut off all operations</li>
          <li>Contact supervisor for system control operations</li>
          <li>Monitor sensor values before and after any control action</li>
        </ul>
      </div>
    </div>
  );
}
