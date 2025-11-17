import React, { useState } from 'react';
import { FaPlus, FaSearch, FaUsers, FaMapMarkerAlt, FaCheckCircle, FaClock, FaTimesCircle } from 'react-icons/fa';
import '../css/list.css';
import './EquipeManagement.css';

function EquipeList() {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('All');
  const [currentPage, setCurrentPage] = useState(1);
  const [showForm, setShowForm] = useState(false);
  const [selectedTeam, setSelectedTeam] = useState(null);
  const [showDetail, setShowDetail] = useState(false);
  const itemsPerPage = 10;

  // Sample team data
  const [teamData, setTeamData] = useState([
    { 
      id: 1, 
      nom: 'Équipe A - Topographie Nord', 
      chef: 'Lore Wynetal', 
      chefMatricule: 'TOP-001',
      membres: ['Marie Dubois', 'Jean Martin', 'Anne Petit'],
      nombreMembres: 3,
      missionsEnCours: 2,
      zone: 'Zone Nord - Dakar',
      status: 'Actif',
      dateCreation: '2023-03-15'
    },
    { 
      id: 2, 
      nom: 'Équipe B - Topographie Ouest', 
      chef: 'Pierre Moreau', 
      chefMatricule: 'TOP-005',
      membres: ['Sophie Laurent', 'Claire Bernard'],
      nombreMembres: 2,
      missionsEnCours: 1,
      zone: 'Zone Ouest - Thiès',
      status: 'Actif',
      dateCreation: '2023-06-10'
    },
    { 
      id: 3, 
      nom: 'Équipe C - Topographie Est', 
      chef: 'Michel Rousseau', 
      chefMatricule: 'TOP-007',
      membres: ['Lore Wynetal', 'Marie Dubois'],
      nombreMembres: 2,
      missionsEnCours: 3,
      zone: 'Zone Est - Kaolack',
      status: 'Actif',
      dateCreation: '2023-09-20'
    },
  ]);

  const filteredData = teamData.filter(team =>
    (team.nom.toLowerCase().includes(searchTerm.toLowerCase()) ||
     team.chef.toLowerCase().includes(searchTerm.toLowerCase())) &&
    (filterStatus === 'All' || team.status === filterStatus)
  );

  const totalPages = Math.ceil(filteredData.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentData = filteredData.slice(startIndex, startIndex + itemsPerPage);

  const handleAddTeam = (newTeam) => {
    const team = {
      id: teamData.length + 1,
      ...newTeam,
      nombreMembres: newTeam.membres.length,
      missionsEnCours: 0,
      dateCreation: new Date().toISOString().split('T')[0],
      status: 'Actif'
    };
    setTeamData([...teamData, team]);
    setShowForm(false);
  };

  const handleDeleteTeam = (id) => {
    if (window.confirm('Êtes-vous sûr de vouloir dissoudre cette équipe ?')) {
      setTeamData(teamData.filter(team => team.id !== id));
      setShowDetail(false);
    }
  };

  const handleViewDetail = (team) => {
    setSelectedTeam(team);
    setShowDetail(true);
  };

  const handleCloseDetail = () => {
    setShowDetail(false);
    setSelectedTeam(null);
  };

  return (
    <div className="list-page">
      <div className="list-header">
        <div className="list-header-text">
          <h1>Gestion des Équipes</h1>
          <p>Gestion et suivi des équipes de topographie</p>
        </div>
        <div className="list-header-actions">
          <button className="btn-primary" onClick={() => setShowForm(!showForm)}>
            <FaPlus /> Créer Équipe
          </button>
        </div>
      </div>

      {showForm && (
        <EquipeForm 
          onSubmit={handleAddTeam}
          onCancel={() => setShowForm(false)}
        />
      )}

      {showDetail && selectedTeam && (
        <EquipeDetail 
          team={selectedTeam}
          onClose={handleCloseDetail}
          onDelete={() => handleDeleteTeam(selectedTeam.id)}
        />
      )}

      <div className="list-toolbar">
        <div className="search-box">
          <FaSearch className="search-icon" />
          <input
            type="text"
            placeholder="Rechercher par nom d'équipe ou chef..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <select 
          value={filterStatus} 
          onChange={(e) => setFilterStatus(e.target.value)}
          className="filter-select"
        >
          <option value="All">Tous les statuts</option>
          <option value="Actif">Actif</option>
          <option value="Inactif">Inactif</option>
        </select>
      </div>

      <div className="list-container">
        <table className="list-table">
          <thead>
            <tr>
              <th>Nom d'équipe</th>
              <th>Chef d'équipe</th>
              <th>Membres</th>
              <th>Missions</th>
              <th>Zone</th>
              <th>Statut</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {currentData.length > 0 ? (
              currentData.map((team) => (
                <tr key={team.id}>
                  <td><strong>{team.nom}</strong></td>
                  <td>{team.chef}</td>
                  <td>
                    <span className="badge badge-info">
                      <FaUsers /> {team.nombreMembres}
                    </span>
                  </td>
                  <td>
                    <span className="badge badge-warning">
                      {team.missionsEnCours}
                    </span>
                  </td>
                  <td>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                      <FaMapMarkerAlt style={{ color: '#184678' }} />
                      {team.zone}
                    </span>
                  </td>
                  <td>
                    <span className={`badge ${team.status === 'Actif' ? 'badge-approved' : 'badge-inactive'}`}>
                      {team.status === 'Actif' ? <FaCheckCircle /> : <FaTimesCircle />} {team.status}
                    </span>
                  </td>
                  <td>
                    <div style={{ display: 'flex', gap: '6px' }}>
                      <button 
                        className="action-btn action-btn-primary" 
                        title="Voir détail"
                        onClick={() => handleViewDetail(team)}
                      >
                        Voir
                      </button>
                      <button className="action-btn action-btn-secondary" title="Modifier">
                        Éditer
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="7" style={{ textAlign: 'center', padding: '20px', color: '#6c757d' }}>
                  <p>Aucune équipe trouvée</p>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="list-pagination">
        <div className="pagination-info">
          Affichage {startIndex + 1} à {Math.min(startIndex + itemsPerPage, filteredData.length)} sur {filteredData.length} entrées
        </div>
        <div className="pagination-controls">
          <button 
            onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
            disabled={currentPage === 1}
            className="pagination-btn"
          >
            ← Précédent
          </button>
          
          {[...Array(Math.min(5, totalPages))].map((_, index) => {
            const pageNum = index + 1;
            return (
              <button
                key={pageNum}
                onClick={() => setCurrentPage(pageNum)}
                className={`pagination-btn ${currentPage === pageNum ? 'active' : ''}`}
              >
                {pageNum}
              </button>
            );
          })}
          
          <button 
            onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
            disabled={currentPage === totalPages}
            className="pagination-btn"
          >
            Suivant →
          </button>
        </div>
      </div>
    </div>
  );
}

// EquipeForm Component
function EquipeForm({ onSubmit, onCancel }) {
  const [formData, setFormData] = useState({
    nom: '',
    chef: '',
    membres: [],
    zone: ''
  });

  const availableAgents = [
    { id: 'TOP-001', name: 'Lore Wynetal' },
    { id: 'TOP-002', name: 'Marie Dubois' },
    { id: 'TOP-003', name: 'Jean Martin' },
    { id: 'TOP-004', name: 'Sophie Laurent' },
    { id: 'TOP-005', name: 'Pierre Moreau' },
    { id: 'TOP-006', name: 'Claire Bernard' },
    { id: 'TOP-007', name: 'Michel Rousseau' },
    { id: 'TOP-008', name: 'Anne Petit' },
  ];

  const zones = [
    'Zone Nord - Dakar',
    'Zone Ouest - Thiès',
    'Zone Est - Kaolack',
    'Zone Sud - Tambacounda',
    'Zone Centre - Kaolack'
  ];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleMembresChange = (e) => {
    const selectedOptions = Array.from(e.target.selectedOptions, option => option.value);
    setFormData(prev => ({
      ...prev,
      membres: selectedOptions
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.nom && formData.chef && formData.membres.length > 0 && formData.zone) {
      onSubmit({
        ...formData,
        chefMatricule: formData.chef
      });
      setFormData({ nom: '', chef: '', membres: [], zone: '' });
    } else {
      alert('Veuillez remplir tous les champs');
    }
  };

  return (
    <div className="equipe-form-container">
      <div className="equipe-form">
        <h2>Créer une nouvelle équipe</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-row">
            <div className="form-group">
              <label>Nom de l'équipe *</label>
              <input
                type="text"
                name="nom"
                value={formData.nom}
                onChange={handleChange}
                placeholder="Ex: Équipe A - Topographie Nord"
                required
              />
            </div>
            <div className="form-group">
              <label>Chef d'équipe *</label>
              <select
                name="chef"
                value={formData.chef}
                onChange={handleChange}
                required
              >
                <option value="">Sélectionner un chef</option>
                {availableAgents.map(agent => (
                  <option key={agent.id} value={agent.id}>
                    {agent.name} ({agent.id})
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Membres de l'équipe *</label>
              <select
                name="membres"
                multiple
                value={formData.membres}
                onChange={handleMembresChange}
                required
              >
                {availableAgents.map(agent => (
                  <option key={agent.id} value={agent.name}>
                    {agent.name} ({agent.id})
                  </option>
                ))}
              </select>
              <small>Maintenez Ctrl (ou Cmd) pour sélectionner plusieurs membres</small>
            </div>
            <div className="form-group">
              <label>Zone d'intervention *</label>
              <select
                name="zone"
                value={formData.zone}
                onChange={handleChange}
                required
              >
                <option value="">Sélectionner une zone</option>
                {zones.map(zone => (
                  <option key={zone} value={zone}>
                    {zone}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="form-actions">
            <button type="submit" className="btn-primary">Créer l'équipe</button>
            <button type="button" className="btn-secondary" onClick={onCancel}>Annuler</button>
          </div>
        </form>
      </div>
    </div>
  );
}

// EquipeDetail Component
function EquipeDetail({ team, onClose, onDelete }) {
  return (
    <div className="equipe-detail-overlay">
      <div className="equipe-detail-container">
        <div className="detail-header">
          <h2>{team.nom}</h2>
          <button className="close-btn" onClick={onClose}>✕</button>
        </div>

        <div className="detail-content">
          <div className="detail-section">
            <h3>Informations générales</h3>
            <div className="detail-grid">
              <div className="detail-item">
                <label>Chef d'équipe</label>
                <p>{team.chef}</p>
              </div>
              <div className="detail-item">
                <label>Zone d'intervention</label>
                <p>{team.zone}</p>
              </div>
              <div className="detail-item">
                <label>Statut</label>
                <p>
                  <span className={`badge ${team.status === 'Actif' ? 'badge-approved' : 'badge-inactive'}`}>
                    {team.status}
                  </span>
                </p>
              </div>
              <div className="detail-item">
                <label>Date de création</label>
                <p>{new Date(team.dateCreation).toLocaleDateString('fr-FR')}</p>
              </div>
            </div>
          </div>

          <div className="detail-section">
            <h3>Membres de l'équipe ({team.nombreMembres})</h3>
            <ul className="members-list">
              {team.membres.map((membre, idx) => (
                <li key={idx}>
                  <FaUsers style={{ marginRight: '8px', color: '#184678' }} />
                  {membre}
                </li>
              ))}
            </ul>
          </div>

          <div className="detail-section">
            <h3>Missions en cours</h3>
            <p style={{ color: '#6c757d' }}>
              {team.missionsEnCours} mission(s) assignée(s) à cette équipe
            </p>
            <div style={{ marginTop: '12px', padding: '12px', background: '#f5f7fa', borderRadius: '8px' }}>
              <p style={{ margin: 0, fontSize: '14px', color: '#2c3e50' }}>
                Détails des missions disponibles dans la section Missions
              </p>
            </div>
          </div>

          <div className="detail-actions">
            <button className="btn-primary">Modifier</button>
            <button className="btn-danger" onClick={onDelete}>Dissoudre l'équipe</button>
            <button className="btn-secondary" onClick={onClose}>Fermer</button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default EquipeList;
