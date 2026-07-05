import React, { useState, useEffect, useRef } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';

const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);
  
  const token = localStorage.getItem('token');
  const user = JSON.parse(localStorage.getItem('user') || 'null');

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setDropdownOpen(false);
    navigate('/login');
    window.location.reload(); // Refresh state
  };

  // Close dropdown on click outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const isActive = (path) => location.pathname === path ? 'active' : '';

  return (
    <header className="header-glass">
      <Link to="/" className="logo">
        <i className="fas fa-route"></i> ExploreNow
      </Link>
      
      <nav className="nav-links">
        <Link to="/" className={`nav-link ${isActive('/')}`}>Home</Link>
        <Link to="/places" className={`nav-link ${isActive('/places')}`}>Places</Link>
        <Link to="/payment" className={`nav-link ${isActive('/payment')}`}>Payment</Link>
        {token && <Link to="/booking" className={`nav-link ${isActive('/booking')}`}>Booking</Link>}
        {token && <Link to="/tourguides" className={`nav-link ${isActive('/tourguides')}`}>Tour Guides</Link>}
        {token && <Link to="/reviews" className={`nav-link ${isActive('/reviews')}`}>Q&A</Link>}
        {token && user && user.role === 'admin' && (
          <Link to="/admin" className={`nav-link ${isActive('/admin')}`} style={{ border: '1px solid var(--primary)', color: 'var(--primary)' }}>
            Dashboard
          </Link>
        )}
      </nav>

      <div className="nav-actions">
        {token && user ? (
          <div className="profile-dropdown-container" ref={dropdownRef}>
            <div className="profile-trigger" onClick={() => setDropdownOpen(!dropdownOpen)}>
              <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" fill="currentColor" viewBox="0 0 16 16">
                <path d="M11 6a3 3 0 1 1-6 0 3 3 0 0 1 6 0"/>
                <path fillRule="evenodd" d="M0 8a8 8 0 1 1 16 0A8 8 0 0 1 0 8m8-7a7 7 0 0 0-5.468 11.37C3.242 11.226 4.805 10 8 10s4.757 1.225 5.468 2.37A7 7 0 0 0 8 1"/>
              </svg>
              <span>{user.username}</span>
              <i className={`fas fa-chevron-down`} style={{ fontSize: '0.75rem', transform: dropdownOpen ? 'rotate(180deg)' : 'none', transition: 'transform 0.2s' }}></i>
            </div>
            
            {dropdownOpen && (
              <div className="profile-dropdown-menu glass-panel">
                <div className="user-summary">
                  <div className="user-summary-name">{user.fullName}</div>
                  <div className="user-summary-email">{user.email}</div>
                </div>
                <Link to="/profile" className="dropdown-item" onClick={() => setDropdownOpen(false)}>
                  <i className="fas fa-user-cog"></i> Edit Profile
                </Link>
                <button onClick={handleLogout} className="dropdown-item" style={{ width: '100%', background: 'none', border: 'none', textAlign: 'left', cursor: 'pointer' }}>
                  <i className="fas fa-sign-out-alt"></i> Logout
                </button>
              </div>
            )}
          </div>
        ) : (
          <>
            <Link to="/login" className="btn btn-ghost" style={{ padding: '8px 16px', fontSize: '0.9rem' }}>Login</Link>
            <Link to="/register" className="btn btn-primary" style={{ padding: '8px 16px', fontSize: '0.9rem' }}>Register</Link>
          </>
        )}
      </div>
    </header>
  );
};

export default Navbar;
