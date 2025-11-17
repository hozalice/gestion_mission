import React, { useState } from 'react';
import { FaPlus, FaSearch, FaCalendarAlt, FaCheckCircle, FaClock, FaTimesCircle } from 'react-icons/fa';
import '../css/list.css';
import './LeaveManagement.css';

function LeaveManagement() {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('All');
  const [filterType, setFilterType] = useState('All');
  const [currentPage, setCurrentPage] = useState(1);
  const [showForm, setShowForm] = useState(false);
  const itemsPerPage = 10;

  // Sample leave data
  const leaveData = [
    { id: 1, agent: 'Lore Wynetal', matricule: 'TOP-001', type: 'Congé', dateDebut: '2024-12-20', dateFin: '2024-12-27', motif: 'Congé annuel', status: 'Validé', dateCreation: '2024-11-15' },
    { id: 2, agent: 'Marie Dubois', matricule: 'TOP-002', type: 'Maladie', dateDebut: '2024-11-18', dateFin: '2024-11-20', motif: 'Grippe', status: 'Validé', dateCreation: '2024-11-18' },
    { id: 3, agent: 'Jean Martin', matricule: 'TOP-003', type: 'RTT', dateDebut: '2024-11-22', dateFin: '2024-11-22', motif: 'Repos compensateur', status: 'En attente', dateCreation: '2024-11-15' },
    { id: 4, agent: 'Sophie Laurent', matricule: 'TOP-004', type: 'Congé', dateDebut: '2024-11-25', dateFin: '2024-11-29', motif: 'Congé annuel', status: 'Refusé', dateCreation: '2024-11-10' },
    { id: 5, agent: 'Pierre Moreau', matricule: 'TOP-005', type: 'Maladie', dateDebut: '2024-11-19', dateFin: '2024-11-19', motif: 'Mal de dos', status: 'Validé', dateCreation: '2024-11-19' },
    { id: 6, agent: 'Claire Bernard', matricule: 'TOP-006', type: 'Congé', dateDebut: '2024-12-09', dateFin: '2024-12-13', motif: 'Congé annuel', status: 'En attente', dateCreation: '2024-11-20' },
    { id: 7, agent: 'Michel Rousseau', matricule: 'TOP-007', type: 'Autre', dateDebut: '2024-11-21', dateFin: '2024-11-21', motif: 'Rendez-vous médical', status: 'Validé', dateCreation: '2024-11-18' },
    { id: 8, agent: 'Anne Petit', matricule: 'TOP-008', type: 'RTT', dateDebut: '2024-12-02', dateFin: '2024-12-02', motif: 'Repos compensateur', status: 'Validé', dateCreation: '2024-11-25' },
  ];

  const types = ['All', 'Congé', 'Maladie', 'RTT', 'Autre'];
  const statuses = ['All', 'Validé', 'En attente', 'Refusé'];

  const filteredData = leaveData.filter(leave =>
    (leave.agent.toLowerCase().includes(searchTerm.toLowerCase()) ||
     leave.matricule.toLowerCase().includes(searchTerm.toLowerCase())) &&
    (filterStatus === 'All' || leave.status === filterStatus) &&
    (filterType === 'All' || leave.type === filterType)
  );

  const totalPages = Math.ceil(filteredData.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentData = filteredData.slice(startIndex, startIndex + itemsPerPage);

  const getStatusBadgeClass = (status) => {
    switch(status) {
      case 'Validé': return 'badge-approved';
      case 'En attente': return 'badge-pending';
      case 'Refusé': return 'badge-inactive';
      default: return 'badge-active';
    }
  };

  const getStatusIcon = (status) => {
    switch(status) {
      case 'Validé': return <FaCheckCircle />;
      case 'En attente': return <FaClock />;
      case 'Refusé': return <FaTimesCircle />;
      default: return <FaCalendarAlt />;
    }
  };

  const calculateDays = (debut, fin) => {
    const start = new Date(debut);
    const end = new Date(fin);
    return Math.ceil((end - start) / (1000 * 60 * 60 * 24)) + 1;
  };

  return (
    <div className="list-page">
      <div className="list-header">
        <div className="list-header-text">
          <h1>Gestion des Absences et Congés</h1>
          <p>Suivi des congés, maladies, RTT et autres absences du personnel</p>
        </div>
        <div className="list-header-actions">
          <button className="btn-primary" onClick={() => setShowForm(!showForm)}>
            <FaPlus /> Nouvelle Absence
          </button>
        </div>
      </div>

      {showForm && (
        <div className="leave-form-container">
          <div className="leave-form">
            <h2>Enregistrer une absence</h2>
            <form>
              <div className="form-row">
                <div className="form-group">
                  <label>Agent *</label>
                  <select required>
                    <option value="">Sélectionner un agent</option>
                    <option value="TOP-001">Lore Wynetal (TOP-001)</option>
                    <option value="TOP-002">Marie Dubois (TOP-002)</option>
                    <option value="TOP-003">Jean Martin (TOP-003)</option>
                    <option value="TOP-004">Sophie Laurent (TOP-004)</option>
                    <option value="TOP-005">Pierre Moreau (TOP-005)</option>
                    <option value="TOP-006">Claire Bernard (TOP-006)</option>
                    <option value="TOP-007">Michel Rousseau (TOP-007)</option>
                    <option value="TOP-008">Anne Petit (TOP-008)</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>Type d'absence *</label>
                  <select required>
                    <option value="">Sélectionner un type</option>
                    <option value="Congé">Congé annuel</option>
                    <option value="Maladie">Maladie</option>
                    <option value="RTT">RTT (Repos compensateur)</option>
                    <option value="Autre">Autre</option>
                  </select>
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Date de début *</label>
                  <input type="date" required />
                </div>
                <div className="form-group">
                  <label>Date de fin *</label>
                  <input type="date" required />
                </div>
              </div>

              <div className="form-group">
                <label>Motif / Description *</label>
                <textarea rows="3" placeholder="Décrivez le motif de l'absence..." required></textarea>
              </div>

              <div className="form-actions">
                <button type="submit" className="btn-primary">Enregistrer</button>
                <button type="button" className="btn-secondary" onClick={() => setShowForm(false)}>Annuler</button>
              </div>
            </form>
          </div>
        </div>
      )}

      <div className="list-toolbar">
        <div className="search-box">
          <FaSearch className="search-icon" />
          <input
            type="text"
            placeholder="Rechercher par nom ou matricule..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <select 
          value={filterType} 
          onChange={(e) => setFilterType(e.target.value)}
          className="filter-select"
        >
          {types.map(type => (
            <option key={type} value={type}>
              {type === 'All' ? 'Tous les types' : type}
            </option>
          ))}
        </select>
        <select 
          value={filterStatus} 
          onChange={(e) => setFilterStatus(e.target.value)}
          className="filter-select"
        >
          {statuses.map(status => (
            <option key={status} value={status}>
              {status === 'All' ? 'Tous les statuts' : status}
            </option>
          ))}
        </select>
      </div>

      <div className="list-container">
        <table className="list-table">
          <thead>
            <tr>
              <th>Agent</th>
              <th>Matricule</th>
              <th>Type</th>
              <th>Date début</th>
              <th>Date fin</th>
              <th>Jours</th>
              <th>Motif</th>
              <th>Statut</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {currentData.length > 0 ? (
              currentData.map((leave) => (
                <tr key={leave.id}>
                  <td>{leave.agent}</td>
                  <td><strong>{leave.matricule}</strong></td>
                  <td>{leave.type}</td>
                  <td>{new Date(leave.dateDebut).toLocaleDateString('fr-FR')}</td>
                  <td>{new Date(leave.dateFin).toLocaleDateString('fr-FR')}</td>
                  <td><strong>{calculateDays(leave.dateDebut, leave.dateFin)}</strong></td>
                  <td>{leave.motif}</td>
                  <td>
                    <span className={`badge ${getStatusBadgeClass(leave.status)}`}>
                      {getStatusIcon(leave.status)} {leave.status}
                    </span>
                  </td>
                  <td>
                    <div style={{ display: 'flex', gap: '6px' }}>
                      <button className="action-btn action-btn-primary" title="Voir détail">
                        Voir
                      </button>
                      {leave.status === 'En attente' && (
                        <button className="action-btn action-btn-secondary" title="Modifier">
                          Éditer
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="9" style={{ textAlign: 'center', padding: '20px', color: '#6c757d' }}>
                  <p>Aucune absence trouvée</p>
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

export default LeaveManagement;
