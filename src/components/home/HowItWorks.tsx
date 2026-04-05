import { motion } from 'framer-motion';

const steps = [
  {
    number: '01',
    title: 'Kies je geur',
    description: 'Selecteer jouw favoriete geur uit onze collectie van premium parfums. Of doe de geurquiz voor persoonlijk advies.',
  },
  {
    number: '02',
    title: 'Bevestig in je auto',
    description: 'Plaats de houten houder op jouw voorkeursplek. Geen luchtroosters nodig — past overal.',
  },
  {
    number: '03',
    title: 'Geniet tot 6 weken',
    description: 'Geniet van luxe geur bij elke rit. Vervang eenvoudig de navulling wanneer je toe bent aan iets nieuws.',
  },
];

export default function HowItWorks() {
  return (
    <section style={{ background: 'var(--black)', padding: '7rem 0' }}>
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '5rem' }}>
          <span className="section-label-light">Hoe het werkt</span>
          <h2
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(2rem, 3.5vw, 3rem)',
              fontStyle: 'italic',
              fontWeight: 500,
              color: 'var(--white)',
              letterSpacing: '-0.02em',
            }}
          >
            In drie stappen genieten
          </h2>
        </div>

        <div className="row g-4 g-md-5">
          {steps.map((step, idx) => (
            <motion.div
              key={idx}
              className="col-12 col-md-4"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] as [number,number,number,number], delay: idx * 0.12 }}
            >
              <div style={{ borderTop: '1px solid rgba(255,255,255,0.08)', paddingTop: '2.25rem' }}>
                <div className="step-number">{step.number}</div>
                <p
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '1.2rem',
                    fontWeight: 600,
                    color: 'var(--white)',
                    marginBottom: '0.75rem',
                    letterSpacing: '-0.01em',
                  }}
                >
                  {step.title}
                </p>
                <p style={{ color: 'rgba(255,255,255,0.45)', fontSize: '0.875rem', lineHeight: 1.8 }}>
                  {step.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
