import React from 'react';
import '../styles/MonitoringCard.css';

export default function MonitoringCard({ title, value, unit, icon, status = 'normal' }) {
  return (
    <div className={`monitoring-card status-${status}`}>
      <div className="card-header">
        <span className="card-icon">{icon}</span>
        <h3 className="card-title">{title}</h3>
      </div>

      <div className="card-body">
        <div className="card-value">
          {value}
          <span className="card-unit">{unit}</span>
        </div>
      </div>

      <div className="card-footer">
        <span className={`status-badge status-${status}`}>
          {status === 'normal' && '✓ Normal'}
          {status === 'warning' && '⚠ Warning'}
          {status === 'danger' && '🔴 Danger'}
        </span>
      </div>
    </div>
  );
}
