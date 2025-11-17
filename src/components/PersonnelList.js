import React, { useState } from 'react';
import { FaPlus, FaSearch } from 'react-icons/fa';
import './css/list.css';

function PersonnelList() {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterBy, setFilterBy] = useState('Active');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 25;

  // Sample personnel data
  const personnelData = [
    { id: 1, name: 'Lore Wynetal', matricule: 'TOP-001', poste: 'Topographe Senior', equipe: 'Équipe A', phone: '65246844', email: 'lore.wynetal@example.com', status: 'Active', dateEntree: '2022-03-15' },
    { id: 2, name: 'Marie Dubois', matricule: 'TOP-002', poste: 'Topographe', equipe: 'Équipe B', phone: '65246845', email: 'marie.dubois@example.com', status: 'Active', dateEntree: '2023-06-10' },
    { id: 3, name: 'Jean Martin', matricule: 'TOP-003', poste: 'Technicien Topographe', equipe: 'Équipe A', phone: '65246846', email: 'jean.martin@example.com', status: 'Active', dateEntree: '2023-01-20' },
    { id: 4, name: 'Sophie Laurent', matricule: 'TOP-004', poste: 'Chef d\'Équipe', equipe: 'Équipe C', phone: '65246847', email: 'sophie.laurent@example.com', status: 'Inactive', dateEntree: '2021-11-05' },
    { id: 5, name: 'Pierre Moreau', matricule: 'TOP-005', poste: 'Topographe', equipe: 'Équipe B', phone: '65246848', email: 'pierre.moreau@example.com', status: 'Active', dateEntree: '2023-09-12' },
    { id: 6, name: 'Claire Bernard', matricule: 'TOP-006', poste: 'Topographe Senior', equipe: 'Équipe A', phone: '65246849', email: 'claire.bernard@example.com', status: 'Active', dateEntree: '2022-02-28' },
    { id: 7, name: 'Michel Rousseau', matricule: 'TOP-007', poste: 'Technicien Topographe', equipe: 'Équipe C', phone: '65246850', email: 'michel.rousseau@example.com', status: 'Active', dateEntree: '2023-07-18' },
    { id: 8, name: 'Anne Petit', matricule: 'TOP-008', poste: 'Topographe', equipe: 'Équipe B', phone: '65246851', email: 'anne.petit@example.com', status: 'Active', dateEntree: '2024-01-08' },
  ];

  const [filterEquipe, setFilterEquipe] = useState('All');
  const [filterPoste, setFilterPoste] = useState('All');

  // Get unique values for filters
  const equipes = ['All', ...new Set(personnelData.map(p => p.equipe))];
  const postes = ['All', ...new Set(personnelData.map(p => p.poste))];

  const filteredData = personnelData.filter(person => 
    person.name.toLowerCase().includes(searchTerm.toLowerCase()) &&
    (filterBy === 'All' || person.status === filterBy) &&
    (filterEquipe === 'All' || person.equipe === filterEquipe) &&
    (filterPoste === 'All' || person.poste === filterPoste)
  );

  const totalPages = Math.ceil(filteredData.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentData = filteredData.slice(startIndex, startIndex + itemsPerPage);

  return (
    <div className="list-page">
      <div className="list-header">
        <div className="list-header-text">
          <h1>Gestion du Personnel</h1>
          <p>Liste complète des topographes et agents de terrain</p>
        </div>
        <div className="list-header-actions">
          <button className="btn-primary">
            <FaPlus /> Ajouter Personnel
          </button>
        </div>
      </div>

      <div className="list-toolbar">
        <div className="search-box">
          <FaSearch className="search-icon" />
          <input
            type="text"
            placeholder="Rechercher par nom, email, téléphone..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <select 
          value={filterBy} 
          onChange={(e) => setFilterBy(e.target.value)}
          className="filter-select"
        >
          <option value="All">Tous les statuts</option>
          <option value="Active">Actif</option>
          <option value="Inactive">Inactif</option>
        </select>
        <select 
          value={filterEquipe} 
          onChange={(e) => setFilterEquipe(e.target.value)}
          className="filter-select"
        >
          {equipes.map(eq => (
            <option key={eq} value={eq}>
              {eq === 'All' ? 'Toutes les équipes' : eq}
            </option>
          ))}
        </select>
        <select 
          value={filterPoste} 
          onChange={(e) => setFilterPoste(e.target.value)}
          className="filter-select"
        >
          {postes.map(pos => (
            <option key={pos} value={pos}>
              {pos === 'All' ? 'Tous les postes' : pos}
            </option>
          ))}
        </select>
      </div>

      <div className="list-container">
        <table className="list-table">
          <thead>
            <tr>
              <th>Matricule</th>
              <th>Nom</th>
              <th>Poste</th>
              <th>Équipe</th>
              <th>Email</th>
              <th>Téléphone</th>
              <th>Statut</th>
              <th>Date d'entrée</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {currentData.length > 0 ? (
              currentData.map((person) => (
                <tr key={person.id}>
                  <td><strong>{person.matricule}</strong></td>
                  <td>{person.name}</td>
                  <td>{person.poste}</td>
                  <td>{person.equipe}</td>
                  <td>{person.email}</td>
                  <td>{person.phone}</td>
                  <td>
                    <span className={`badge badge-${person.status.toLowerCase()}`}>
                      {person.status === 'Active' ? 'Actif' : 'Inactif'}
                    </span>
                  </td>
                  <td>{new Date(person.dateEntree).toLocaleDateString('fr-FR')}</td>
                  <td>
                    <div style={{ display: 'flex', gap: '6px' }}>
                      <button className="action-btn action-btn-primary" title="Voir détail">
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
                <td colSpan="9" style={{ textAlign: 'center', padding: '20px', color: '#6c757d' }}>
                  <p>Aucun personnel trouvé</p>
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

export default PersonnelList;
