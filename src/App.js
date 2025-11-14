import React, { useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Login from './components/login';
import Dashboard from './components/Dashboard';
import PersonnelList from './components/PersonnelList';
import Layout from './components/Layout';
import './App.css';

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  return (
    <div className="App">
      <BrowserRouter>
        {isLoggedIn ? (
          <Routes>
            <Route path="/" element={<Layout />}>
              <Route index element={<Navigate to="/dashboard" replace />} />
              <Route path="dashboard" element={<Dashboard />} />
              <Route path="personnel-list" element={<PersonnelList />} />
              <Route path="add-personnel" element={<div className="page-placeholder">Ajouter Personnel (à développer)</div>} />
              <Route path="leave-management" element={<div className="page-placeholder">Gestion Congés (à développer)</div>} />
              <Route path="team-list" element={<div className="page-placeholder">Liste des équipes (à développer)</div>} />
              <Route path="create-team" element={<div className="page-placeholder">Créer Équipe (à développer)</div>} />
              <Route path="mission-list" element={<div className="page-placeholder">Liste des missions (à développer)</div>} />
              <Route path="new-mission" element={<div className="page-placeholder">Nouvelle Mission (à développer)</div>} />
              <Route path="planning" element={<div className="page-placeholder">Planning (à développer)</div>} />
              <Route path="location" element={<div className="page-placeholder">Localisation (à développer)</div>} />
            </Route>
            <Route path="*" element={<Navigate to="/dashboard" replace />} />
          </Routes>
        ) : (
          <Routes>
            <Route path="*" element={<Login onLogin={() => setIsLoggedIn(true)} />} />
          </Routes>
        )}
      </BrowserRouter>
    </div>
  );
}

export default App;
