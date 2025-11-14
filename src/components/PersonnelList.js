import React, { useState } from 'react';
import './css/personnelList.css';

function PersonnelList() {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterBy, setFilterBy] = useState('Active');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 25;

  // Sample personnel data
  const personnelData = [
    { id: 1, name: 'Lore Wynetal', company: 'Bobs Company', phone: '65246844', owner: 'Lore Wynetal', status: 'Active', kycStatus: 'In Review' },
    { id: 2, name: 'Marie Dubois', company: 'Tech Solutions', phone: '65246845', owner: 'Marie Dubois', status: 'Active', kycStatus: 'In Review' },
    { id: 3, name: 'Jean Martin', company: 'Geo Services', phone: '65246846', owner: 'Jean Martin', status: 'Active', kycStatus: 'Approved' },
    { id: 4, name: 'Sophie Laurent', company: 'Survey Corp', phone: '65246847', owner: 'Sophie Laurent', status: 'Inactive', kycStatus: 'Pending' },
    { id: 5, name: 'Pierre Moreau', company: 'Mapping Ltd', phone: '65246848', owner: 'Pierre Moreau', status: 'Active', kycStatus: 'In Review' },
    { id: 6, name: 'Claire Bernard', company: 'Topo Expert', phone: '65246849', owner: 'Claire Bernard', status: 'Active', kycStatus: 'Approved' },
    { id: 7, name: 'Michel Rousseau', company: 'Land Survey', phone: '65246850', owner: 'Michel Rousseau', status: 'Active', kycStatus: 'In Review' },
    { id: 8, name: 'Anne Petit', company: 'Geo Tech', phone: '65246851', owner: 'Anne Petit', status: 'Active', kycStatus: 'Pending' },
  ];

  const filteredData = personnelData.filter(person => 
    person.name.toLowerCase().includes(searchTerm.toLowerCase()) &&
    (filterBy === 'All' || person.status === filterBy)
  );

  const totalPages = Math.ceil(filteredData.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentData = filteredData.slice(startIndex, startIndex + itemsPerPage);

  return (
    <div className="personnel-container">
            <div className="personnel-table-container">
              <table className="personnel-table">
                <thead>
                  <tr>
                    <th>MERCHANT NAME</th>
                    <th>COMPANY NAME</th>
                    <th>PHONE NUMBER</th>
                    <th>OWNER NAME</th>
                    <th>STATUS</th>
                    <th>KYC STATUS</th>
                    <th>ACTION</th>
                  </tr>
                </thead>
                <tbody>
                  {currentData.map((person) => (
                    <tr key={person.id}>
                      <td>{person.name}</td>
                      <td>{person.company}</td>
                      <td>{person.phone}</td>
                      <td>{person.owner}</td>
                      <td>
                        <span className={`status-badge ${person.status.toLowerCase()}`}>
                          {person.status}
                        </span>
                      </td>
                      <td>
                        <span className={`kyc-badge ${person.kycStatus.toLowerCase().replace(' ', '-')}`}>
                          {person.kycStatus}
                        </span>
                      </td>
                      <td>
                        <button className="action-btn manage-btn">
                          Manage
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="pagination">
              <div className="pagination-info">
                Showing {startIndex + 1} to {Math.min(startIndex + itemsPerPage, filteredData.length)} of {filteredData.length} entries
              </div>
              <div className="pagination-controls">
                <button 
                  onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                  disabled={currentPage === 1}
                  className="pagination-btn"
                >
                  Prev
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
                  Next
                </button>
                
                <div className="entries-select">
                  <span>Show Entries:</span>
                  <select className="entries-dropdown">
                    <option value="25">25</option>
                    <option value="50">50</option>
                    <option value="100">100</option>
                  </select>
                </div>
              </div>
            </div>
    </div>
  );
}

export default PersonnelList;
