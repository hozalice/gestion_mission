import React from 'react';
import { FaUsers, FaMapMarkedAlt, FaUserTie, FaTools, FaMapSigns, FaPlus, FaClock } from 'react-icons/fa';
import './css/dashboard.css';

function Dashboard() {
  return (
    <>
      <div className="dashboard-grid">
        <div className="dashboard-card">
          <div className="card-header">
            <h3>Personnel</h3>
            <span className="card-icon"><FaUsers /></span>
          </div>
          <div className="card-content">
            <div className="stat-number">24</div>
            <div className="stat-label">Topographes actifs</div>
          </div>
        </div>
        
        <div className="dashboard-card">
          <div className="card-header">
            <h3>Missions</h3>
            <span className="card-icon"><FaMapMarkedAlt /></span>
          </div>
          <div className="card-content">
            <div className="stat-number">8</div>
            <div className="stat-label">Levés en cours</div>
          </div>
        </div>
        
        <div className="dashboard-card">
          <div className="card-header">
            <h3>Équipes</h3>
            <span className="card-icon"><FaUserTie /></span>
          </div>
          <div className="card-content">
            <div className="stat-number">5</div>
            <div className="stat-label">Équipes terrain</div>
          </div>
        </div>
        
        <div className="dashboard-card">
          <div className="card-header">
            <h3>Matériel</h3>
            <span className="card-icon"><FaTools /></span>
          </div>
          <div className="card-content">
            <div className="stat-number">156</div>
            <div className="stat-label">Instruments disponibles</div>
          </div>
        </div>
      </div>
      
      <div className="recent-activities">
        <h2>Activités Récentes</h2>
        <div className="activities-list">
          <div className="activity-item">
            <div className="activity-icon"><FaMapSigns /></div>
            <div className="activity-content">
              <div className="activity-title">Nouveau levé topographique initié</div>
              <div className="activity-time">Il y a 2 heures</div>
            </div>
          </div>
          
          <div className="activity-item">
            <div className="activity-icon"><FaPlus /></div>
            <div className="activity-content">
              <div className="activity-title">Nouveau topographe ajouté</div>
              <div className="activity-time">Il y a 4 heures</div>
            </div>
          </div>
          
          <div className="activity-item">
            <div className="activity-icon"><FaClock /></div>
            <div className="activity-content">
              <div className="activity-title">Maintenance instruments programmée</div>
              <div className="activity-time">Il y a 1 jour</div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Dashboard;
