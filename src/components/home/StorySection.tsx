import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

export default function StorySection() {
  return (
    <section className="story-section">
      <div className="row g-0">
        {/* Image */}
        <div className="col-12 col-md-6 story-image-wrap">
          <motion.img
            src="https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=900&q=85"
            alt="Oadsy product in auto interieur"
            loading="lazy"
            initial={{ scale: 1.06 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] as [number,number,number,number] }}
          />
        </div>

        {/* Text */}
        <div className="col-12 col-md-6 story-text-wrap">
          <span className="section-label-light">Signatuur geur</span>
          <h2
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(2rem, 3.5vw, 3rem)',
              fontStyle: 'italic',
              fontWeight: 500,
              color: 'var(--white)',
              lineHeight: 1.1,
              letterSpacing: '-0.02em',
              marginBottom: '1.5rem',
            }}
          >
            Laat je verleiden<br />door Arabian Tonka.
          </h2>
          <p
            style={{
              color: 'rgba(255,255,255,0.55)',
              lineHeight: 1.85,
              marginBottom: '2.75rem',
              fontSize: '0.925rem',
              maxWidth: '360px',
            }}
          >
            Warme tonkaboon en fluwelige amber geven je auto een discrete, luxe signatuur.
            Een blijvende indruk — voor jou en je passagiers.
          </p>
          <Link to="/product/starter-kit-arabian-tonka" className="btn-white">
            Ontdek nu
          </Link>
        </div>
      </div>
    </section>
  );
}
