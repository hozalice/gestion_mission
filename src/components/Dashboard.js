import React from 'react';
import { Pie, Line, Bar } from 'react-chartjs-2';
import { Chart, ArcElement, CategoryScale, LinearScale, PointElement, LineElement, BarElement, Tooltip, Legend } from 'chart.js';
import { FaUsers, FaMapMarkedAlt, FaUserTie, FaTools, FaFileAlt, FaCar, FaMap } from 'react-icons/fa';
import './css/dashboard.css';

Chart.register(ArcElement, CategoryScale, LinearScale, PointElement, LineElement, BarElement, Tooltip, Legend);

const missionsPie = {
  labels: ['Planifiées', 'En cours', 'Clôturées'],
  datasets: [{
    data: [40, 35, 25],
    backgroundColor: ['#3498db', '#f1c40f', '#27ae60'],
    borderColor: '#fff',
    borderWidth: 2
  }]
};

const personnelLine = {
  labels: ['Jan', 'Fév', 'Mar', 'Avr', 'Mai', 'Juin'],
  datasets: [{
    label: 'Personnel actif',
    data: [16, 18, 22, 20, 24, 27],
    fill: true,
    borderColor: '#184678',
    backgroundColor: 'rgba(52, 152, 219, 0.18)',
    tension: 0.36,
    pointBackgroundColor: '#184678',
    pointRadius: 4
  }]
};

const vehiculeBar = {
  labels: ['Voiture', 'Pickup', 'Moto', 'Camion'],
  datasets: [{
    label: 'Véhicules disponibles',
    data: [3, 4, 1, 1],
    backgroundColor: '#db3434',
    borderRadius: 8,
    maxBarThickness: 32
  }]
};

function Dashboard() {
  return (
    <div className="dashboard-page">
      <div className="dashboard-header">
        <div className="dashboard-header-text">
          <h1>Tableau de bord</h1>
          <p>Vue globale et visuelle des KPIs et données.</p>
        </div>
      </div>
      <div className="dashboard-visuals">
        <div className="chart-card">
          <h3><FaMapMarkedAlt /> Répartition Missions</h3>
          <Pie data={missionsPie} />
        </div>
        <div className="chart-card">
          <h3><FaUsers /> Personnel 6 derniers mois</h3>
          <Line data={personnelLine} options={{
            plugins: { legend: { display: false } },
            scales: { y: { grid: { color: '#eaeaea' } } }
          }} />
        </div>
        <div className="chart-card">
          <h3><FaCar /> Véhicules disponibles</h3>
          <Bar data={vehiculeBar} options={{
            plugins: { legend: { display: false } },
            scales: { x: { grid: { color: '#f6f6f6' } }, y: { grid: { color: '#ebebeb' } } }
          }} />
        </div>
      </div>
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
        <div className="dashboard-card">
          <div className="card-header">
            <h3>Rapports</h3>
            <span className="card-icon"><FaFileAlt /></span>
          </div>
          <div className="card-content">
            <div className="stat-number">12</div>
            <div className="stat-label">En attente de validation</div>
          </div>
        </div>
        <div className="dashboard-card">
          <div className="card-header">
            <h3>Webmapping</h3>
            <span className="card-icon"><FaMap /></span>
          </div>
          <div className="card-content">
            <div className="stat-number">Carte</div>
            <div className="stat-label">Zones/missions</div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
