import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { FiSearch, FiShoppingBag, FiX, FiMenu } from 'react-icons/fi';
import { useCart } from '../../context/CartContext';

export default function Navbar() {
  const { totalItems, openCart } = useCart();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <nav className="oadsy-navbar">
        <div className="container w-100">
          <div className="d-flex align-items-center justify-content-between">

            {/* Brand */}
            <Link to="/" className="brand text-decoration-none" style={{ minWidth: '100px' }}>
              Oadsy
            </Link>

            {/* Center nav — desktop */}
            <div className="d-none d-md-flex align-items-center gap-5">
              <NavLink
                to="/shop"
                className={({ isActive }) =>
                  `nav-link-custom text-decoration-none${isActive ? ' active' : ''}`
                }
              >
                Shop
              </NavLink>
              <NavLink
                to="/geurquiz"
                className={({ isActive }) =>
                  `nav-link-custom text-decoration-none${isActive ? ' active' : ''}`
                }
              >
                Geurquiz
              </NavLink>
              <NavLink
                to="/over-oadsy"
                className={({ isActive }) =>
                  `nav-link-custom text-decoration-none${isActive ? ' active' : ''}`
                }
              >
                Over Oadsy
              </NavLink>
            </div>

            {/* Right icons */}
            <div className="d-flex align-items-center gap-1" style={{ minWidth: '100px', justifyContent: 'flex-end' }}>
              <button className="icon-btn" aria-label="Zoeken">
                <FiSearch size={19} />
              </button>
              <button className="icon-btn" aria-label="Winkelwagen" onClick={openCart} style={{ position: 'relative' }}>
                <FiShoppingBag size={19} />
                {totalItems > 0 && (
                  <span className="cart-badge">{totalItems > 9 ? '9+' : totalItems}</span>
                )}
              </button>
              <button
                className="icon-btn d-md-none ms-1"
                aria-label="Menu"
                onClick={() => setMenuOpen(true)}
              >
                <FiMenu size={21} />
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile overlay */}
      {menuOpen && (
        <div
          className="cart-overlay open"
          onClick={() => setMenuOpen(false)}
          style={{ zIndex: 1060 }}
        />
      )}

      {/* Mobile menu */}
      <div
        style={{
          position: 'fixed',
          top: 0,
          right: menuOpen ? 0 : '-100%',
          width: '280px',
          height: '100vh',
          background: 'var(--black)',
          zIndex: 1061,
          transition: 'right 0.3s cubic-bezier(0.4,0,0.2,1)',
          display: 'flex',
          flexDirection: 'column',
          padding: '1.5rem',
        }}
      >
        <div className="d-flex justify-content-between align-items-center mb-5">
          <span style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem', fontWeight: 600, fontStyle: 'italic', color: 'var(--white)', letterSpacing: '-0.02em' }}>
            Oadsy
          </span>
          <button
            onClick={() => setMenuOpen(false)}
            style={{ background: 'none', border: 'none', color: 'rgba(255,255,255,0.6)', cursor: 'pointer', padding: '10px', margin: '-10px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
            aria-label="Menu sluiten"
          >
            <FiX size={22} />
          </button>
        </div>

        <nav className="d-flex flex-column gap-4">
          {[
            { to: '/shop', label: 'Shop' },
            { to: '/geurquiz', label: 'Geurquiz' },
            { to: '/over-oadsy', label: 'Over Oadsy' },
          ].map(({ to, label }) => (
            <NavLink
              key={to}
              to={to}
              onClick={() => setMenuOpen(false)}
              style={({ isActive }) => ({
                color: isActive ? 'var(--white)' : 'rgba(255,255,255,0.55)',
                fontSize: '1.1rem',
                fontWeight: 500,
                textDecoration: 'none',
                letterSpacing: '0.02em',
                transition: 'color 0.2s',
              })}
            >
              {label}
            </NavLink>
          ))}
        </nav>

        <div style={{ marginTop: 'auto', borderTop: '1px solid rgba(255,255,255,0.08)', paddingTop: '1.5rem' }}>
          <Link
            to="/shop"
            onClick={() => setMenuOpen(false)}
            className="btn-white"
            style={{ width: '100%', textAlign: 'center', display: 'block' }}
          >
            Shop nu
          </Link>
        </div>
      </div>
    </>
  );
}
