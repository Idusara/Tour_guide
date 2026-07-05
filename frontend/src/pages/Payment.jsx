import React, { useState } from 'react';

const Payment = () => {
  const [formData, setFormData] = useState({
    fullname: '',
    email: '',
    cardnumber: '',
    expiry: '',
    cvv: ''
  });
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    let { name, value } = e.target;
    
    // Format card number to 16 digits max
    if (name === 'cardnumber') {
      value = value.replace(/\D/g, '').substring(0, 16);
    }
    // Format expiry to MM/YY
    if (name === 'expiry') {
      value = value.replace(/\D/g, '');
      if (value.length > 2) {
        value = `${value.substring(0, 2)}/${value.substring(2, 4)}`;
      }
      value = value.substring(0, 5);
    }
    // Format CVV to 3 digits
    if (name === 'cvv') {
      value = value.replace(/\D/g, '').substring(0, 3);
    }

    setFormData({ ...formData, [name]: value });
    setError('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const { fullname, email, cardnumber, expiry, cvv } = formData;

    if (!fullname || !email || cardnumber.length < 16 || expiry.length < 5 || cvv.length < 3) {
      setError('Please fill out all payment fields correctly.');
      return;
    }

    setSuccess(true);
  };

  const handleReset = () => {
    setFormData({
      fullname: '',
      email: '',
      cardnumber: '',
      expiry: '',
      cvv: ''
    });
    setSuccess(false);
  };

  return (
    <div className="page-container fade-in-el" style={{ minHeight: '80vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div className="glass-panel" style={{ width: '100%', maxWidth: '480px', padding: '40px' }}>
        <h2 style={{ textAlign: 'center', fontSize: '2rem', fontWeight: '800', color: 'var(--primary)', marginBottom: '10px' }}>
          Payment Gateway
        </h2>
        <p style={{ textAlign: 'center', color: 'var(--text-secondary)', marginBottom: '30px', fontSize: '0.95rem' }}>
          Secure Checkout for ExploreNow Tours
        </p>

        {success ? (
          <div style={{ textAlign: 'center', padding: '20px 0' }}>
            <div style={{
              width: '80px',
              height: '80px',
              borderRadius: '50%',
              background: 'rgba(16, 185, 129, 0.15)',
              border: '2px solid var(--secondary)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '3rem',
              color: 'var(--secondary)',
              margin: '0 auto 20px auto'
            }}>
              <i className="fas fa-check-circle"></i>
            </div>
            <h3 style={{ fontSize: '1.5rem', fontWeight: '700', marginBottom: '10px' }}>Payment Approved!</h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', marginBottom: '25px' }}>
              Your tour guides have been reserved. Confirmation receipt was sent to <strong>{formData.email}</strong>.
            </p>
            <button onClick={handleReset} className="btn btn-primary" style={{ width: '100%' }}>
              Make Another Payment
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit}>
            {error && <div className="alert alert-error">{error}</div>}

            <div className="form-group">
              <label className="form-label" htmlFor="fullname">Cardholder Full Name</label>
              <input
                type="text"
                name="fullname"
                id="fullname"
                className="form-input"
                required
                value={formData.fullname}
                onChange={handleChange}
                placeholder="e.g. John Doe"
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
                onChange={handleChange}
                placeholder="e.g. john@example.com"
              />
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="cardnumber">Card Number</label>
              <div style={{ position: 'relative' }}>
                <input
                  type="text"
                  name="cardnumber"
                  id="cardnumber"
                  className="form-input"
                  required
                  value={formData.cardnumber}
                  onChange={handleChange}
                  placeholder="1234 5678 1234 5678"
                  style={{ width: '100%', paddingRight: '45px' }}
                />
                <i className="far fa-credit-card" style={{ position: 'absolute', right: '15px', top: '15px', color: 'var(--text-secondary)' }}></i>
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '30px' }}>
              <div className="form-group" style={{ marginBottom: 0 }}>
                <label className="form-label" htmlFor="expiry">Expiry (MM/YY)</label>
                <input
                  type="text"
                  name="expiry"
                  id="expiry"
                  className="form-input"
                  required
                  value={formData.expiry}
                  onChange={handleChange}
                  placeholder="MM/YY"
                />
              </div>
              <div className="form-group" style={{ marginBottom: 0 }}>
                <label className="form-label" htmlFor="cvv">CVV</label>
                <input
                  type="password"
                  name="cvv"
                  id="cvv"
                  className="form-input"
                  required
                  value={formData.cvv}
                  onChange={handleChange}
                  placeholder="123"
                />
              </div>
            </div>

            <button type="submit" className="btn btn-primary" style={{ width: '100%', padding: '14px' }}>
              <i className="fas fa-lock"></i> Process Payment
            </button>
          </form>
        )}
      </div>
    </div>
  );
};

export default Payment;
