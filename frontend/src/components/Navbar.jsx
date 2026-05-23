import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import '../styles/Navbar.css';

export default function Navbar({ connectionStatus }) {
  const navigate = useNavigate();
  const { logout, user } = useAuth();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <h1>⚡ PLTU Monitoring</h1>
      </div>

      <div className="navbar-center">
        <span className={`status-indicator ${connectionStatus ? 'connected' : 'disconnected'}`}>
          <span className="status-dot"></span>
          {connectionStatus ? 'Connected' : 'Disconnected'}
        </span>
      </div>

      <div className="navbar-right">
        <span className="username">👤 {user?.username}</span>
        <button onClick={handleLogout} className="logout-button">
          Logout
        </button>
      </div>
    </nav>
  );
}
