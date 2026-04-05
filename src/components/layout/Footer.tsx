import { useState } from 'react';
import { Link } from 'react-router-dom';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) { setSubscribed(true); setEmail(''); }
  };

  return (
    <footer className="oadsy-footer" style={{ paddingTop: '5rem', paddingBottom: '2rem' }}>
      <div className="container">
        <div className="row g-4 mb-5">

          {/* Brand */}
          <div className="col-12 col-md-4">
            <Link to="/" className="text-decoration-none">
              <span className="footer-brand" style={{ display: 'block', marginBottom: '1rem' }}>
                Oadsy
              </span>
            </Link>
            <p style={{ fontSize: '0.875rem', lineHeight: 1.75, maxWidth: '280px' }}>
              Luxe autoparfum voor wie de reis even belangrijk vindt als de bestemming.
              Handgemaakt met zorg.
            </p>
          </div>

          {/* Shop */}
          <div className="col-6 col-md-2 offset-md-1">
            <p className="footer-heading">Shop</p>
            <Link to="/shop" className="footer-link">Alle producten</Link>
            <Link to="/shop" className="footer-link">Starter Kits</Link>
            <Link to="/shop" className="footer-link">Navullingen</Link>
            <Link to="/geurquiz" className="footer-link">Geurquiz</Link>
          </div>

          {/* Info */}
          <div className="col-6 col-md-2">
            <p className="footer-heading">Info</p>
            <Link to="/over-oadsy" className="footer-link">Over Oadsy</Link>
            <a href="#" className="footer-link">Verzending</a>
            <a href="#" className="footer-link">Retourneren</a>
            <a href="#" className="footer-link">FAQ</a>
            <a href="#" className="footer-link">Contact</a>
          </div>

          {/* Newsletter */}
          <div className="col-12 col-md-3">
            <p className="footer-heading">Blijf op de hoogte</p>
            <p style={{ fontSize: '0.85rem', marginBottom: '1rem', lineHeight: 1.6 }}>
              Ontvang exclusieve aanbiedingen als eerste in je inbox.
            </p>
            {subscribed ? (
              <p style={{ fontSize: '0.875rem', color: 'rgba(255,255,255,0.7)', fontWeight: 500 }}>
                Bedankt voor je aanmelding.
              </p>
            ) : (
              <form onSubmit={handleSubscribe} style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <input
                  type="email"
                  className="newsletter-input"
                  placeholder="jouw@email.nl"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
                <button
                  type="submit"
                  className="btn-white"
                  style={{ padding: '11px 20px', fontSize: '0.8rem' }}
                >
                  Aanmelden
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Bottom bar */}
        <div
          className="d-flex flex-wrap justify-content-between align-items-center pt-3 gap-3"
          style={{ borderTop: '1px solid rgba(255,255,255,0.08)' }}
        >
          <p style={{ fontSize: '0.78rem', color: 'rgba(255,255,255,0.3)', margin: 0 }}>
            © 2025 Oadsy. Alle rechten voorbehouden.
          </p>
          <div className="d-flex gap-2 align-items-center flex-wrap">
            {['iDEAL', 'Visa', 'Mastercard', 'PayPal'].map((m) => (
              <span key={m} className="payment-badge">{m}</span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
