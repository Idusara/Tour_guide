import React, { useState, useEffect } from 'react';

const Reviews = () => {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const currentUser = JSON.parse(localStorage.getItem('user') || 'null');

  // New review form
  const [formData, setFormData] = useState({
    answer1: '',
    answer2: '',
    answer3: '',
    destination: 'Sigiriya',
    suggestions: ''
  });

  // Edit review state
  const [editModalOpen, setEditModalOpen] = useState(false);
  const [selectedReview, setSelectedReview] = useState(null);
  const [editFormData, setEditFormData] = useState({
    answer1: '',
    answer2: '',
    answer3: '',
    destination: '',
    suggestions: ''
  });

  const fetchReviews = async () => {
    const token = localStorage.getItem('token');
    try {
      const response = await fetch('http://localhost:5000/api/reviews', {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.message || 'Failed to fetch reviews');
      }
      setReviews(data);
    } catch (err) {
      setError(err.message || 'Could not load feedback posts');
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
      const response = await fetch('http://localhost:5000/api/reviews', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(formData)
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.message || 'Feedback submission failed');
      }
      setSuccess('Thank you! Your feedback has been posted.');
      setFormData({
        answer1: '',
        answer2: '',
        answer3: '',
        destination: 'Sigiriya',
        suggestions: ''
      });
      fetchReviews();
    } catch (err) {
      setError(err.message || 'Could not save feedback');
    }
  };

  const handleOpenEdit = (rev) => {
    setSelectedReview(rev);
    setEditFormData({
      answer1: rev.answer1,
      answer2: rev.answer2,
      answer3: rev.answer3,
      destination: rev.destination,
      suggestions: rev.suggestions || ''
    });
    setEditModalOpen(true);
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem('token');
    try {
      const response = await fetch(`http://localhost:5000/api/reviews/${selectedReview._id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(editFormData)
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.message || 'Failed to update feedback');
      }
      setSuccess('Feedback updated successfully.');
      setEditModalOpen(false);
      fetchReviews();
    } catch (err) {
      setError(err.message || 'Could not update feedback');
    }
  };

  const handleDelete = async (reviewId) => {
    if (!window.confirm('Are you sure you want to remove this feedback?')) return;
    
    const token = localStorage.getItem('token');
    try {
      const response = await fetch(`http://localhost:5000/api/reviews/${reviewId}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${token}` }
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.message || 'Failed to delete feedback');
      }
      setSuccess('Feedback removed.');
      fetchReviews();
    } catch (err) {
      setError(err.message || 'Could not delete feedback');
    }
  };

  useEffect(() => {
    fetchReviews();
  }, []);

  return (
    <div className="page-container fade-in-el" style={{ minHeight: '85vh' }}>
      <h2 className="section-title">Q&A & Tour Feedback</h2>

      {error && <div className="alert alert-error">{error}</div>}
      {success && <div className="alert alert-success">{success}</div>}

      <div className="reviews-grid">
        {/* Left Side: Submit Form */}
        <div className="glass-panel review-form-panel">
          <h3 style={{ fontSize: '1.4rem', fontWeight: '700', marginBottom: '20px' }}>Leave Your Review</h3>
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label className="form-label">Destination Visited</label>
              <select
                name="destination"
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
              <label className="form-label" htmlFor="answer1">1. How was your overall experience with the guide?</label>
              <input
                type="text"
                name="answer1"
                id="answer1"
                className="form-input"
                required
                value={formData.answer1}
                onChange={handleInputChange}
                placeholder="e.g. Excellent guiding skills..."
              />
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="answer2">2. Was the guide friendly and punctual?</label>
              <input
                type="text"
                name="answer2"
                id="answer2"
                className="form-input"
                required
                value={formData.answer2}
                onChange={handleInputChange}
                placeholder="e.g. Very polite and arrived early..."
              />
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="answer3">3. How was the transportation and travel comfort?</label>
              <input
                type="text"
                name="answer3"
                id="answer3"
                className="form-input"
                required
                value={formData.answer3}
                onChange={handleInputChange}
                placeholder="e.g. Modern air-conditioned vehicle..."
              />
            </div>

            <div className="form-group" style={{ marginBottom: '25px' }}>
              <label className="form-label" htmlFor="suggestions">Suggestions / Comments</label>
              <textarea
                name="suggestions"
                id="suggestions"
                className="form-input"
                rows="3"
                value={formData.suggestions}
                onChange={handleInputChange}
                placeholder="Any recommendations or comments..."
              ></textarea>
            </div>

            <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
              <i className="fas fa-paper-plane"></i> Submit Feedback
            </button>
          </form>
        </div>

        {/* Right Side: Feed */}
        <div className="reviews-feed">
          <h3 style={{ fontSize: '1.4rem', fontWeight: '700', marginBottom: '20px' }}>What Travelers Say</h3>
          {loading ? (
            <div style={{ textAlign: 'center', padding: '40px' }}>
              <i className="fas fa-spinner fa-spin fa-2x" style={{ color: 'var(--primary)' }}></i>
            </div>
          ) : reviews.length > 0 ? (
            reviews.map((rev) => {
              const isOwner = currentUser && rev.user && (rev.user._id === currentUser.id || currentUser.role === 'admin');
              return (
                <div key={rev._id} className="review-bubble glass-panel fade-in-el">
                  <div className="review-bubble-header">
                    <div className="reviewer-info">
                      <div className="reviewer-avatar">
                        {(rev.user?.fullName || 'A')[0].toUpperCase()}
                      </div>
                      <div className="reviewer-meta">
                        <h4>{rev.user?.fullName || 'Anonymous Traveler'}</h4>
                        <p>Visited {rev.destination}</p>
                      </div>
                    </div>
                    {isOwner && (
                      <div style={{ display: 'flex', gap: '8px' }}>
                        <button
                          onClick={() => handleOpenEdit(rev)}
                          className="btn btn-ghost"
                          style={{ padding: '6px 10px', fontSize: '0.8rem' }}
                        >
                          <i className="fas fa-edit"></i>
                        </button>
                        <button
                          onClick={() => handleDelete(rev._id)}
                          className="btn btn-danger"
                          style={{ padding: '6px 10px', fontSize: '0.8rem', background: 'rgba(239,68,68,0.15)', color:'#ef4444' }}
                        >
                          <i className="fas fa-trash-alt"></i>
                        </button>
                      </div>
                    )}
                  </div>
                  <div className="review-body">
                    <div className="review-qa-item">
                      <div className="review-qa-q">Guide Experience</div>
                      <div className="review-qa-a">{rev.answer1}</div>
                    </div>
                    <div className="review-qa-item">
                      <div className="review-qa-q">Friendliness & Punctuality</div>
                      <div className="review-qa-a">{rev.answer2}</div>
                    </div>
                    <div className="review-qa-item">
                      <div className="review-qa-q">Transport & Comfort</div>
                      <div className="review-qa-a">{rev.answer3}</div>
                    </div>
                    {rev.suggestions && (
                      <div style={{ marginTop: '10px', fontStyle: 'italic', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                        "{rev.suggestions}"
                      </div>
                    )}
                  </div>
                </div>
              );
            })
          ) : (
            <div className="glass-panel" style={{ padding: '40px', textAlignment: 'center', color: 'var(--text-secondary)' }}>
              <p style={{ textAlign: 'center' }}>No reviews have been posted yet. Be the first to leave a review!</p>
            </div>
          )}
        </div>
      </div>

      {/* Edit Review Modal */}
      {editModalOpen && (
        <div className="modal-overlay">
          <div className="modal-content glass-panel">
            <div className="modal-header">
              <h3 style={{ fontSize: '1.3rem', fontWeight: '700' }}>Modify Feedback</h3>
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
                <label className="form-label">1. Overall experience with the guide?</label>
                <input
                  type="text"
                  name="answer1"
                  className="form-input"
                  required
                  value={editFormData.answer1}
                  onChange={handleEditInputChange}
                />
              </div>

              <div className="form-group">
                <label className="form-label">2. Guide friendliness & punctuality?</label>
                <input
                  type="text"
                  name="answer2"
                  className="form-input"
                  required
                  value={editFormData.answer2}
                  onChange={handleEditInputChange}
                />
              </div>

              <div className="form-group">
                <label className="form-label">3. Transportation & comfort?</label>
                <input
                  type="text"
                  name="answer3"
                  className="form-input"
                  required
                  value={editFormData.answer3}
                  onChange={handleEditInputChange}
                />
              </div>

              <div className="form-group" style={{ marginBottom: '25px' }}>
                <label className="form-label">Suggestions / Comments</label>
                <textarea
                  name="suggestions"
                  className="form-input"
                  rows="3"
                  value={editFormData.suggestions}
                  onChange={handleEditInputChange}
                ></textarea>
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

export default Reviews;
