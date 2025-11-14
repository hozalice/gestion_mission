import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import logo from '../assets/Logo.png';
import { FaHome, FaUsers, FaUserTie, FaMapMarkedAlt, FaMapSigns, FaUserPlus, FaCalendarAlt, FaPlus, FaClipboardList } from 'react-icons/fa';
import './css/sidebar.css';

function Sidebar() {
  const [openDropdowns, setOpenDropdowns] = useState({});
  const location = useLocation();

  const toggleDropdown = (menuId) => {
    setOpenDropdowns(prev => ({
      ...prev,
      [menuId]: !prev[menuId]
    }));
  };

  return (
    <div className="sidebar">
      <div className="sidebar-logo">
        <img src={logo} alt="ILS Logo" className="sidebar-logo-img" />
      </div>
      
      <nav className="sidebar-nav">
        <ul className="nav-list">
          <li className={`nav-item ${location.pathname === '/dashboard' ? 'active' : ''}`}>
            <Link to="/dashboard" className="nav-link">
              <span className="nav-icon"><FaHome /></span>
              <span className="nav-text">Accueil</span>
            </Link>
          </li>
          
          <li className="nav-item dropdown">
            <div className="nav-link dropdown-toggle" onClick={() => toggleDropdown('rh')}>
              <span className="nav-icon"><FaUsers /></span>
              <span className="nav-text">RH</span>
              <span className={`dropdown-arrow ${openDropdowns.rh ? 'open' : ''}`}>▼</span>
            </div>
            <ul className={`dropdown-menu ${openDropdowns.rh ? 'show' : ''}`}>
              <li className="dropdown-item">
                <Link to="/personnel-list">
                  Liste Personnel
                </Link>
              </li>
              <li className="dropdown-item">
                <Link to="/add-personnel">
                  Ajouter Personnel
                </Link>
              </li>
              <li className="dropdown-item">
                <Link to="/leave-management">
                  Gestion Congés
                </Link>
              </li>
            </ul>
          </li>
          
          <li className="nav-item dropdown">
            <div className="nav-link dropdown-toggle" onClick={() => toggleDropdown('equipe')}>
              <span className="nav-icon"><FaUserTie /></span>
              <span className="nav-text">Équipe</span>
              <span className={`dropdown-arrow ${openDropdowns.equipe ? 'open' : ''}`}>▼</span>
            </div>
            <ul className={`dropdown-menu ${openDropdowns.equipe ? 'show' : ''}`}>
              <li className="dropdown-item">
                <Link to="/team-list">
                  Liste Équipes
                </Link>
              </li>
              <li className="dropdown-item">
                <Link to="/create-team">
                  Créer Équipe
                </Link>
              </li>
            </ul>
          </li>
          
          <li className="nav-item dropdown">
            <div className="nav-link dropdown-toggle" onClick={() => toggleDropdown('mission')}>
              <span className="nav-icon"><FaMapMarkedAlt /></span>
              <span className="nav-text">Mission</span>
              <span className={`dropdown-arrow ${openDropdowns.mission ? 'open' : ''}`}>▼</span>
            </div>
            <ul className={`dropdown-menu ${openDropdowns.mission ? 'show' : ''}`}>
              <li className="dropdown-item">
                <Link to="/mission-list">
                  Liste Missions
                </Link>
              </li>
              <li className="dropdown-item">
                <Link to="/new-mission">
                  Nouvelle Mission
                </Link>
              </li>
              <li className="dropdown-item">
                <Link to="/planning">
                  Planning
                </Link>
              </li>
            </ul>
          </li>
          
          <li className={`nav-item ${location.pathname === '/location' ? 'active' : ''}`}>
            <Link to="/location" className="nav-link">
              <span className="nav-icon"><FaMapSigns /></span>
              <span className="nav-text">Localisation</span>
            </Link>
          </li>
        </ul>
      </nav>
    </div>
  );
}

export default Sidebar;
