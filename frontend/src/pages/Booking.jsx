import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const Booking = () => {
  const location = useLocation();
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  
  // Form input state
  const [formData, setFormData] = useState({
    destination: 'Sigiriya',
    language: 'English',
    date: '',
    time: ''
  });

  // Edit Modal state
  const [editModalOpen, setEditModalOpen] = useState(false);
  const [selectedBooking, setSelectedBooking] = useState(null);
  const [editFormData, setEditFormData] = useState({
    destination: '',
    language: '',
    date: '',
    time: ''
  });

  const fetchBookings = async () => {
    const token = localStorage.getItem('token');
    try {
      const response = await fetch('http://localhost:5000/api/bookings', {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.message || 'Failed to fetch bookings');
      }
      setBookings(data);
    } catch (err) {
      setError(err.message || 'Could not load bookings list');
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
      const response = await fetch('http://localhost:5000/api/bookings', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(formData)
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.message || 'Booking submission failed');
      }
      setSuccess('Booking requested successfully!');
      setFormData({
        destination: 'Sigiriya',
        language: 'English',
        date: '',
        time: ''
      });
      fetchBookings();
    } catch (err) {
      setError(err.message || 'Could not create booking');
    }
  };

  const handleOpenEdit = (bk) => {
    setSelectedBooking(bk);
    setEditFormData({
      destination: bk.destination,
      language: bk.language,
      date: bk.date,
      time: bk.time
    });
    setEditModalOpen(true);
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem('token');
    try {
      const response = await fetch(`http://localhost:5000/api/bookings/${selectedBooking._id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(editFormData)
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.message || 'Failed to update booking');
      }
      setSuccess('Booking updated successfully!');
      setEditModalOpen(false);
      fetchBookings();
    } catch (err) {
      setError(err.message || 'Could not update booking');
    }
  };

  const handleDelete = async (bookingId) => {
    if (!window.confirm('Are you sure you want to cancel this booking?')) return;
    
    const token = localStorage.getItem('token');
    try {
      const response = await fetch(`http://localhost:5000/api/bookings/${bookingId}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${token}` }
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.message || 'Failed to cancel booking');
      }
      setSuccess('Booking cancelled successfully.');
      fetchBookings();
    } catch (err) {
      setError(err.message || 'Could not delete booking');
    }
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  useEffect(() => {
    if (location.state && location.state.destination) {
      let dest = location.state.destination;
      if (dest.includes("Adam's Peak") || dest.includes("Sri Pada")) {
        dest = "Adam's Peak";
      }
      setFormData(prev => ({ ...prev, destination: dest }));
    }
  }, [location]);

  return (
    <div className="page-container fade-in-el" style={{ minHeight: '85vh' }}>
      <h2 className="section-title">Tour Bookings</h2>
      
      {error && <div className="alert alert-error">{error}</div>}
      {success && <div className="alert alert-success">{success}</div>}

      <div className="booking-split-container">
        {/* Left Column: Create Form */}
        <div className="glass-panel booking-form-box">
          <h3 style={{ fontSize: '1.4rem', fontWeight: '700', marginBottom: '20px' }}>Request a Guide</h3>
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label className="form-label" htmlFor="destination">Select Destination</label>
              <select
                name="destination"
                id="destination"
                className="form-input"
                value={formData.destination}
                onChange={handleInputChange}
              >
                <option value="Sigiriya">Sigiriya</option>
                <option value="Ella">Ella</option>
                <option value="Nuwara Eliya">Nuwara Eliya</option>
                <option value="Horton Plains">Horton Plains</option>
                <option value="Pinnawala">Pinnawala</option>
                <option value="Adam's Peak">Adam's Peak</option>
                <option value="Mirissa">Mirissa</option>
                <option value="Unawatuna">Unawatuna</option>
                <option value="Kandy">Kandy</option>
              </select>
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="language">Preferred Language</label>
              <select
                name="language"
                id="language"
                className="form-input"
                value={formData.language}
                onChange={handleInputChange}
              >
                <option value="English">English</option>
                <option value="Sinhala">Sinhala</option>
                <option value="Tamil">Tamil</option>
                <option value="German">German</option>
                <option value="French">French</option>
                <option value="Russian">Russian</option>
              </select>
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="date">Tour Date</label>
              <input
                type="date"
                name="date"
                id="date"
                className="form-input"
                required
                value={formData.date}
                onChange={handleInputChange}
              />
            </div>

            <div className="form-group" style={{ marginBottom: '25px' }}>
              <label className="form-label" htmlFor="time">Preferred Time</label>
              <input
                type="time"
                name="time"
                id="time"
                className="form-input"
                required
                value={formData.time}
                onChange={handleInputChange}
              />
            </div>

            <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
              <i className="fas fa-paper-plane"></i> Submit Booking Request
            </button>
          </form>
        </div>

        {/* Right Column: Bookings Listing */}
        <div className="bookings-list-box">
          <h3 style={{ fontSize: '1.4rem', fontWeight: '700', marginBottom: '20px' }}>Active Bookings</h3>
          {loading ? (
            <div style={{ textAlign: 'center', padding: '40px' }}>
              <i className="fas fa-spinner fa-spin fa-2x" style={{ color: 'var(--primary)' }}></i>
            </div>
          ) : bookings.length > 0 ? (
            bookings.map((bk) => (
              <div key={bk._id} className="booking-item-card glass-panel fade-in-el">
                <div className="booking-details">
                  <h3>{bk.destination}</h3>
                  <p><i className="fas fa-language" style={{ color: 'var(--primary)', marginRight: '6px' }}></i> {bk.language}</p>
                  <p><i className="far fa-calendar-alt" style={{ color: 'var(--primary)', marginRight: '6px' }}></i> {bk.date}</p>
                  <p><i className="far fa-clock" style={{ color: 'var(--primary)', marginRight: '6px' }}></i> {bk.time}</p>
                  {bk.user && typeof bk.user === 'object' && (
                    <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '8px' }}>
                      Booked by: {bk.user.fullName} ({bk.user.username})
                    </p>
                  )}
                </div>
                <div className="booking-actions">
                  <button onClick={() => handleOpenEdit(bk)} className="btn btn-ghost" style={{ padding: '8px 12px', fontSize: '0.85rem' }}>
                    <i className="fas fa-edit"></i> Edit
                  </button>
                  <button onClick={() => handleDelete(bk._id)} className="btn btn-danger" style={{ padding: '8px 12px', fontSize: '0.85rem' }}>
                    <i className="fas fa-trash-alt"></i> Cancel
                  </button>
                </div>
              </div>
            ))
          ) : (
            <div className="glass-panel" style={{ padding: '40px', textAlignment: 'center', color: 'var(--text-secondary)' }}>
              <p style={{ textAlign: 'center' }}>You have no active tour bookings yet. Submit the form to schedule your first tour!</p>
            </div>
          )}
        </div>
      </div>

      {/* Edit Booking Modal */}
      {editModalOpen && (
        <div className="modal-overlay">
          <div className="modal-content glass-panel">
            <div className="modal-header">
              <h3 style={{ fontSize: '1.3rem', fontWeight: '700' }}>Modify Booking</h3>
              <span className="modal-close" onClick={() => setEditModalOpen(false)}>&times;</span>
            </div>
            <form onSubmit={handleUpdate}>
              <div className="form-group">
                <label className="form-label">Destination</label>
                <select
                  name="destination"
                  className="form-input"
                  value={editFormData.destination}
                  onChange={handleEditInputChange}
                >
                  <option value="Sigiriya">Sigiriya</option>
                  <option value="Ella">Ella</option>
                  <option value="Nuwara Eliya">Nuwara Eliya</option>
                  <option value="Horton Plains">Horton Plains</option>
                  <option value="Pinnawala">Pinnawala</option>
                  <option value="Adam's Peak">Adam's Peak</option>
                  <option value="Mirissa">Mirissa</option>
                  <option value="Unawatuna">Unawatuna</option>
                  <option value="Kandy">Kandy</option>
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">Language</label>
                <select
                  name="language"
                  className="form-input"
                  value={editFormData.language}
                  onChange={handleEditInputChange}
                >
                  <option value="English">English</option>
                  <option value="Sinhala">Sinhala</option>
                  <option value="Tamil">Tamil</option>
                  <option value="German">German</option>
                  <option value="French">French</option>
                  <option value="Russian">Russian</option>
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">Date</label>
                <input
                  type="date"
                  name="date"
                  className="form-input"
                  required
                  value={editFormData.date}
                  onChange={handleEditInputChange}
                />
              </div>

              <div className="form-group" style={{ marginBottom: '25px' }}>
                <label className="form-label">Time</label>
                <input
                  type="time"
                  name="time"
                  className="form-input"
                  required
                  value={editFormData.time}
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

export default Booking;
