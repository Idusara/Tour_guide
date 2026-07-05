import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="footer-glass">
      <div className="footer-container">
        <div className="footer-section">
          <h3>Quick Links</h3>
          <ul>
            <li><Link to="/about">About Us</Link></li>
            <li><Link to="/places">Explore Places</Link></li>
          </ul>
          <div className="footer-socials">
            <a href="https://facebook.com" target="_blank" rel="noreferrer" className="social-circle">
              <i className="fab fa-facebook-f"></i>
            </a>
            <a href="https://wa.me/your-number" target="_blank" rel="noreferrer" className="social-circle">
              <i className="fab fa-whatsapp"></i>
            </a>
            <a href="https://youtube.com" target="_blank" rel="noreferrer" className="social-circle">
              <i className="fab fa-youtube"></i>
            </a>
          </div>
        </div>
        
        <div className="footer-section">
          <h3>Contact Us</h3>
          <p><i className="fas fa-envelope" style={{ marginRight: '8px', color: 'var(--primary)' }}></i> info@explorenow.com</p>
          <p><i className="fas fa-phone" style={{ marginRight: '8px', color: 'var(--primary)' }}></i> +94 11 234 5678</p>
          <p><i className="fas fa-map-marker-alt" style={{ marginRight: '8px', color: 'var(--primary)' }}></i> 123 Tour Street, Colombo, Sri Lanka</p>
        </div>
        
        <div className="footer-section">
          <h3>Location</h3>
          <div className="footer-map-box">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d126743.63161899567!2d79.7861643!3d6.9218333!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ae253d10f7a7003%3A0x320b2e4d32d3838d!2sColombo%2C%20Sri%20Lanka!5e0!3m2!1sen!2sus!4v1715431234567!5m2!1sen!2sus" 
              width="100%" 
              height="150" 
              style={{ border: 0 }} 
              allowFullScreen="" 
              loading="lazy" 
              title="Colombo Sri Lanka Location Map"
              referrerPolicy="no-referrer-when-downgrade">
            </iframe>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} ExploreNow Tours. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
