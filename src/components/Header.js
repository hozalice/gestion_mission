import React from 'react';
import './css/header.css';

function Header() {
  return (
    <header className="header">
      <div className="header-left">
        <button className="menu-toggle">
          <span className="hamburger-line"></span>
          <span className="hamburger-line"></span>
          <span className="hamburger-line"></span>
        </button>
        
        <div className="breadcrumb">
          <span className="breadcrumb-icon">📄</span>
          <span className="breadcrumb-text">Page Actuel</span>
        </div>
      </div>
      
      <div className="header-right">
        <div className="user-profile">
          <div className="user-avatar">
            <span className="avatar-icon">👤</span>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;
