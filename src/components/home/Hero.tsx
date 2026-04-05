import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export default function Hero() {
  const imgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const img = imgRef.current;
    if (!img) return;
    if (img.complete) { img.classList.add('loaded'); return; }
    img.onload = () => img.classList.add('loaded');
  }, []);

  return (
    <section className="hero-split">
      {/* ── Left: Black panel ─────────────────── */}
      <div className="hero-split-left">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
        >
          {/* Label */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              marginBottom: '2rem',
            }}
          >
            <span style={{ width: '24px', height: '1px', background: 'var(--brown-warm)', display: 'block', flexShrink: 0 }} />
            <span
              style={{
                fontSize: '0.65rem',
                fontWeight: 700,
                letterSpacing: '0.2em',
                textTransform: 'uppercase',
                color: 'rgba(255,255,255,0.4)',
              }}
            >
              Luxe Autoparfum
            </span>
          </div>

          {/* Headline */}
          <motion.h1
            style={{
              fontFamily: 'var(--font-display)',
              fontStyle: 'italic',
              fontWeight: 500,
              fontSize: 'clamp(2.8rem, 4.5vw, 5rem)',
              lineHeight: 1.04,
              letterSpacing: '-0.025em',
              color: 'var(--white)',
              marginBottom: '1.75rem',
            }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: EASE, delay: 0.15 }}
          >
            De Geur Van<br />Elke Rit.
          </motion.h1>

          {/* Subtext */}
          <motion.p
            style={{
              fontSize: '0.95rem',
              color: 'rgba(255,255,255,0.5)',
              lineHeight: 1.8,
              maxWidth: '320px',
              marginBottom: '2.75rem',
            }}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: EASE, delay: 0.28 }}
          >
            Premium houten houders en handgemaakte geuren. Elke rit een herinnering.
          </motion.p>

          {/* CTAs */}
          <motion.div
            style={{ display: 'flex', flexDirection: 'column', gap: '10px', maxWidth: '220px' }}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: EASE, delay: 0.4 }}
          >
            <Link to="/shop" className="btn-white" style={{ textAlign: 'center' }}>
              Ontdek collectie
            </Link>
            <Link
              to="/geurquiz"
              style={{
                fontSize: '0.72rem',
                fontWeight: 600,
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                color: 'rgba(255,255,255,0.4)',
                textAlign: 'center',
                padding: '6px 0',
                transition: 'color 0.2s',
              }}
            >
              Of doe de geurquiz →
            </Link>
          </motion.div>

          {/* Social proof */}
          <motion.div
            style={{
              marginTop: '3rem',
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
            }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.65 }}
          >
            <div style={{ display: 'flex' }}>
              {['#c9b99a','#b8a88a','#a8977a'].map((c, i) => (
                <div
                  key={i}
                  style={{
                    width: '28px',
                    height: '28px',
                    borderRadius: '50%',
                    background: c,
                    border: '2px solid var(--black)',
                    marginLeft: i > 0 ? '-8px' : 0,
                    zIndex: 3 - i,
                  }}
                />
              ))}
            </div>
            <p style={{ fontSize: '0.72rem', color: 'rgba(255,255,255,0.4)', lineHeight: 1.4 }}>
              <strong style={{ color: 'rgba(255,255,255,0.7)' }}>700+</strong> klanten gingen je voor
            </p>
          </motion.div>
        </motion.div>
      </div>

      {/* ── Right: Lifestyle photo ─────────────── */}
      <div className="hero-split-right">
        <img
          ref={imgRef}
          src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=1400&q=85"
          alt="Oadsy autoparfum"
        />
      </div>
    </section>
  );
}
