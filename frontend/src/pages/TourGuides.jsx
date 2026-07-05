import React, { useState, useEffect } from 'react';

const TourGuides = () => {
  const [guides, setGuides] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  // Check if admin
  const user = JSON.parse(localStorage.getItem('user') || 'null');
  const isAdmin = user && user.role === 'admin';

  // Add guide form state
  const [formData, setFormData] = useState({
    fullname: '',
    email: '',
    gender: 'Male',
    specialization: 'Culture',
    dateofbirth: ''
  });

  // Edit modal state
  const [editModalOpen, setEditModalOpen] = useState(false);
  const [selectedGuide, setSelectedGuide] = useState(null);
  const [editFormData, setEditFormData] = useState({
    fullname: '',
    email: '',
    gender: '',
    specialization: '',
    dateofbirth: ''
  });

  const fetchGuides = async () => {
    const token = localStorage.getItem('token');
    try {
      const response = await fetch('http://localhost:5000/api/tourguides', {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.message || 'Failed to fetch tour guides');
      }
      setGuides(data);
    } catch (err) {
      setError(err.message || 'Could not load tour guides');
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError('');
    setSuccess('');
  };

  const handleEditInputChange = (e) => {
    setEditFormData({ ...editFormData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem('token');
    try {
      const response = await fetch('http://localhost:5000/api/tourguides', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(formData)
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.message || 'Failed to add tour guide');
      }
      setSuccess('Tour guide added successfully!');
      setFormData({
        fullname: '',
        email: '',
        gender: 'Male',
        specialization: 'Culture',
        dateofbirth: ''
      });
      fetchGuides();
    } catch (err) {
      setError(err.message || 'Could not save tour guide');
    }
  };

  const handleOpenEdit = (gd) => {
    setSelectedGuide(gd);
    setEditFormData({
      fullname: gd.fullname,
      email: gd.email,
      gender: gd.gender,
      specialization: gd.specialization,
      dateofbirth: gd.dateofbirth
    });
    setEditModalOpen(true);
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem('token');
    try {
      const response = await fetch(`http://localhost:5000/api/tourguides/${selectedGuide._id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(editFormData)
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.message || 'Failed to update guide');
      }
      setSuccess('Tour guide updated successfully!');
      setEditModalOpen(false);
      fetchGuides();
    } catch (err) {
      setError(err.message || 'Could not update tour guide');
    }
  };

  const handleDelete = async (guideId) => {
    if (!window.confirm('Are you sure you want to remove this tour guide?')) return;
    
    const token = localStorage.getItem('token');
    try {
      const response = await fetch(`http://localhost:5000/api/tourguides/${guideId}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${token}` }
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.message || 'Failed to remove tour guide');
      }
      setSuccess('Tour guide removed successfully.');
      fetchGuides();
    } catch (err) {
      setError(err.message || 'Could not delete tour guide');
    }
  };

  useEffect(() => {
    fetchGuides();
  }, []);

  return (
    <div className="page-container fade-in-el" style={{ minHeight: '85vh' }}>
      <h2 className="section-title">Tour Guides Directory</h2>

      {error && <div className="alert alert-error">{error}</div>}
      {success && <div className="alert alert-success">{success}</div>}

      <div className="booking-split-container" style={{ gridTemplateColumns: isAdmin ? '1.1fr 2fr' : '1fr' }}>
        {/* Left Column: Admin Add Guide */}
        {isAdmin && (
          <div className="glass-panel booking-form-box">
            <h3 style={{ fontSize: '1.4rem', fontWeight: '700', marginBottom: '20px' }}>Register a Guide</h3>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label className="form-label" htmlFor="fullname">Full Name</label>
                <input
                  type="text"
                  name="fullname"
                  id="fullname"
                  className="form-input"
                  required
                  value={formData.fullname}
                  onChange={handleInputChange}
                  placeholder="e.g. Priyantha Silva"
                />
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="email">Email Address</label>
                <input
                  type="email"
                  name="email"
                  id="email"
                  className="form-input"
                  required
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder="e.g. priyantha@example.com"
                />
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="gender">Gender</label>
                <select
                  name="gender"
                  id="gender"
                  className="form-input"
                  value={formData.gender}
                  onChange={handleInputChange}
                >
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="specialization">Specialization</label>
                <select
                  name="specialization"
                  id="specialization"
                  className="form-input"
                  value={formData.specialization}
                  onChange={handleInputChange}
                >
                  <option value="Culture">Culture & History</option>
                  <option value="Wildlife">Wildlife & Safari</option>
                  <option value="Trekking">Hiking & Trekking</option>
                  <option value="Surfing">Surfing & Water Sports</option>
                  <option value="Culinary">Culinary & Cooking</option>
                </select>
              </div>

              <div className="form-group" style={{ marginBottom: '25px' }}>
                <label className="form-label" htmlFor="dateofbirth">Date of Birth</label>
                <input
                  type="date"
                  name="dateofbirth"
                  id="dateofbirth"
                  className="form-input"
                  required
                  value={formData.dateofbirth}
                  onChange={handleInputChange}
                />
              </div>

              <button type="submit" className="btn btn-secondary" style={{ width: '100%' }}>
                <i className="fas fa-user-plus"></i> Save Tour Guide
              </button>
            </form>
          </div>
        )}

        {/* Right Column: Guides Listing */}
        <div className="bookings-list-box">
          <h3 style={{ fontSize: '1.4rem', fontWeight: '700', marginBottom: '20px' }}>Our Certified Guides</h3>
          {loading ? (
            <div style={{ textAlign: 'center', padding: '40px' }}>
              <i className="fas fa-spinner fa-spin fa-2x" style={{ color: 'var(--primary)' }}></i>
            </div>
          ) : guides.length > 0 ? (
            <div style={{ display: 'grid', gridTemplateColumns: isAdmin ? '1fr' : 'repeat(auto-fill, minmax(340px, 1fr))', gap: '20px' }}>
              {guides.map((gd) => (
                <div key={gd._id} className="booking-item-card glass-panel fade-in-el">
                  <div style={{ display: 'flex', gap: '15px', alignItems: 'center' }}>
                    <div style={{
                      width: '50px',
                      height: '50px',
                      borderRadius: '50%',
                      background: 'rgba(59, 130, 246, 0.1)',
                      border: '1px solid var(--primary)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '1.5rem',
                      color: 'var(--primary)'
                    }}>
                      <i className="fas fa-user-tie"></i>
                    </div>
                    <div>
                      <h3 style={{ fontSize: '1.15rem' }}>{gd.fullname}</h3>
                      <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>{gd.email}</p>
                      <p style={{ fontSize: '0.85rem', color: 'var(--primary)', fontWeight: '600', marginTop: '3px' }}>
                        <i className="fas fa-award"></i> {gd.specialization} Specialization
                      </p>
                      <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                        Gender: {gd.gender} | Born: {new Date(gd.dateofbirth).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                  {isAdmin && (
                    <div className="booking-actions">
                      <button onClick={() => handleOpenEdit(gd)} className="btn btn-ghost" style={{ padding: '8px 12px', fontSize: '0.85rem' }}>
                        <i className="fas fa-edit"></i> Edit
                      </button>
                      <button onClick={() => handleDelete(gd._id)} className="btn btn-danger" style={{ padding: '8px 12px', fontSize: '0.85rem' }}>
                        <i className="fas fa-trash-alt"></i> Delete
                      </button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          ) : (
            <div className="glass-panel" style={{ padding: '40px', textAlignment: 'center', color: 'var(--text-secondary)' }}>
              <p style={{ textAlign: 'center' }}>No tour guides have been registered yet.</p>
            </div>
          )}
        </div>
      </div>

      {/* Edit Guide Modal */}
      {editModalOpen && (
        <div className="modal-overlay">
          <div className="modal-content glass-panel">
            <div className="modal-header">
              <h3 style={{ fontSize: '1.3rem', fontWeight: '700' }}>Modify Tour Guide</h3>
              <span className="modal-close" onClick={() => setEditModalOpen(false)}>&times;</span>
            </div>
            <form onSubmit={handleUpdate}>
              <div className="form-group">
                <label className="form-label">Full Name</label>
                <input
                  type="text"
                  name="fullname"
                  className="form-input"
                  required
                  value={editFormData.fullname}
                  onChange={handleEditInputChange}
                />
              </div>

              <div className="form-group">
                <label className="form-label">Email Address</label>
                <input
                  type="email"
                  name="email"
                  className="form-input"
                  required
                  value={editFormData.email}
                  onChange={handleEditInputChange}
                />
              </div>

              <div className="form-group">
                <label className="form-label">Gender</label>
                <select
                  name="gender"
                  className="form-input"
                  value={editFormData.gender}
                  onChange={handleEditInputChange}
                >
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">Specialization</label>
                <select
                  name="specialization"
                  className="form-input"
                  value={editFormData.specialization}
                  onChange={handleEditInputChange}
                >
                  <option value="Culture">Culture & History</option>
                  <option value="Wildlife">Wildlife & Safari</option>
                  <option value="Trekking">Hiking & Trekking</option>
                  <option value="Surfing">Surfing & Water Sports</option>
                  <option value="Culinary">Culinary & Cooking</option>
                </select>
              </div>

              <div className="form-group" style={{ marginBottom: '25px' }}>
                <label className="form-label">Date of Birth</label>
                <input
                  type="date"
                  name="dateofbirth"
                  className="form-input"
                  required
                  value={editFormData.dateofbirth}
                  onChange={handleEditInputChange}
                />
              </div>

              <div style={{ display: 'flex', gap: '15px', justifyContent: 'flex-end' }}>
                <button type="button" className="btn btn-ghost" onClick={() => setEditModalOpen(false)}>Cancel</button>
                <button type="submit" className="btn btn-primary">Save Changes</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default TourGuides;
