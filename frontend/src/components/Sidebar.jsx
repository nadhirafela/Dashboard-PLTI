import React from 'react';
import { Menu, X } from 'lucide-react';
import '../styles/Sidebar.css';

export default function Sidebar({ isOpen, onToggle }) {
  const menuItems = [
    { icon: '📊', label: 'Dashboard', href: '#dashboard' },
    { icon: '📈', label: 'Analytics', href: '#analytics' },
    { icon: '⚙️', label: 'Settings', href: '#settings' },
    { icon: '📋', label: 'Reports', href: '#reports' },
    { icon: '❓', label: 'Help', href: '#help' }
  ];

  return (
    <>
      <button className="sidebar-toggle" onClick={() => onToggle(!isOpen)}>
        {isOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      <aside className={`sidebar ${isOpen ? 'open' : 'closed'}`}>
        <div className="sidebar-content">
          <ul className="menu-list">
            {menuItems.map((item, index) => (
              <li key={index}>
                <a href={item.href} className="menu-item">
                  <span className="menu-icon">{item.icon}</span>
                  {isOpen && <span className="menu-label">{item.label}</span>}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </aside>
    </>
  );
}
