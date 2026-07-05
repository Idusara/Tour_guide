import React from 'react';

const AboutUs = () => {
  return (
    <div className="page-container fade-in-el" style={{ minHeight: '80vh' }}>
      <h2 className="section-title">About Us</h2>
      
      <div className="glass-panel" style={{ padding: '40px', marginTop: '30px' }}>
        <h3 style={{ fontSize: '1.8rem', fontWeight: '800', marginBottom: '15px', color: 'var(--primary)' }}>
          Explore Sri Lanka With Certified Guides
        </h3>
        
        <p style={{ color: 'var(--text-secondary)', fontSize: '1.05rem', marginBottom: '25px', lineHeight: '1.8' }}>
          ExploreNow is a premium online travel companion platform designed to bridge the gap between global travelers and certified local guides in Sri Lanka. We believe that the heart of travel lies in experiencing a culture through the eyes of its people. By connecting you with knowledgeable, friendly, and bilingual local guides, we guarantee an authentic travel journey tailored specifically to your tastes and schedules.
        </p>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '30px', marginTop: '40px' }}>
          <div style={{ background: 'rgba(29, 53, 87, 0.03)', padding: '25px', borderRadius: '12px', border: '1px solid var(--surface-border)' }}>
            <h4 style={{ fontSize: '1.2rem', fontWeight: '700', color: 'var(--primary)', marginBottom: '12px' }}>
              <i className="fas fa-bullseye" style={{ color: 'var(--primary)', marginRight: '10px' }}></i> Our Mission
            </h4>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
              To empower travelers with authentic, safe, and enriching tour experiences while creating sustainable livelihoods for local guides across Sri Lanka.
            </p>
          </div>

          <div style={{ background: 'rgba(29, 53, 87, 0.03)', padding: '25px', borderRadius: '12px', border: '1px solid var(--surface-border)' }}>
            <h4 style={{ fontSize: '1.2rem', fontWeight: '700', color: 'var(--primary)', marginBottom: '12px' }}>
              <i className="fas fa-shield-alt" style={{ color: 'var(--primary)', marginRight: '10px' }}></i> Safe & Secure
            </h4>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
              Every single guide in our database is verified, certified by tourism departments, and reviews are audited to ensure highest levels of hospitality.
            </p>
          </div>

          <div style={{ background: 'rgba(29, 53, 87, 0.03)', padding: '25px', borderRadius: '12px', border: '1px solid var(--surface-border)' }}>
            <h4 style={{ fontSize: '1.2rem', fontWeight: '700', color: 'var(--primary)', marginBottom: '12px' }}>
              <i className="fas fa-history" style={{ color: 'var(--primary)', marginRight: '10px' }}></i> Tailored Tours
            </h4>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
              From culinary journeys and safaris to history walks, match with specialists in German, French, Russian, Sinhala, and Tamil languages.
            </p>
          </div>
        </div>

        <div style={{ marginTop: '50px', textAlign: 'center' }}>
          <h3 style={{ fontSize: '1.5rem', fontWeight: '700', marginBottom: '15px' }}>Ready to Explore?</h3>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '25px' }}>
            Book a private tour guide and discover the ancient wonders, waterfalls, and sand beaches of Sri Lanka.
          </p>
          <a href="/places" className="btn btn-primary" style={{ padding: '12px 30px' }}>
            Browse Destinations
          </a>
        </div>
      </div>
    </div>
  );
};

export default AboutUs;
