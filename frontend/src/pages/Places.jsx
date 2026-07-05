import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { destinationsData } from './Home';

const Places = () => {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');

  const filteredPlaces = destinationsData.filter(place =>
    place.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    place.subtitle.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="page-container fade-in-el" style={{ minHeight: '80vh' }}>
      <h2 className="section-title">Explore Sri Lanka</h2>
      
      {/* Search Bar */}
      <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '40px' }}>
        <div style={{ position: 'relative', width: '100%', maxWidth: '500px' }}>
          <input
            type="text"
            className="form-input"
            placeholder="Search by city or landmark..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={{ width: '100%', paddingLeft: '45px', borderRadius: '30px' }}
          />
          <i className="fas fa-search" style={{ position: 'absolute', left: '20px', top: '15px', color: 'var(--text-secondary)' }}></i>
        </div>
      </div>

      {filteredPlaces.length > 0 ? (
        <div className="destinations-grid">
          {filteredPlaces.map((dest) => (
            <div
              key={dest.id}
              className="destination-card glass-panel"
              onClick={() => navigate(`/places/${dest.id}`)}
            >
              <img src={dest.img} alt={dest.name} className="destination-card-img" />
              <div className="destination-card-content">
                <h3 className="destination-card-title">{dest.name}</h3>
                <p className="destination-card-desc">{dest.subtitle}</p>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div style={{ textAlignment: 'center', padding: '40px 0', color: 'var(--text-secondary)' }}>
          <p style={{ textAlign: 'center', fontSize: '1.2rem' }}>No destinations match your search term.</p>
        </div>
      )}
    </div>
  );
};

export default Places;
