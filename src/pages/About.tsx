import { Link } from 'react-router-dom';

const values = [
  {
    title: 'Duurzaamheid',
    description:
      'Onze houten houders worden gemaakt van FSC-gecertificeerd hout. Milieuvriendelijke verpakking, minimale footprint.',
  },
  {
    title: 'Kwaliteit',
    description:
      'Elk parfum is samengesteld door ervaren geurspecialisten. Alleen premium ingrediënten die lang meegaan.',
  },
  {
    title: 'Passie',
    description:
      'Opgericht door autoliefhebbers, voor autoliefhebbers. Wij begrijpen dat de auto meer is dan vervoer.',
  },
];

export default function About() {
  return (
    <main>
      {/* Hero */}
      <div
        style={{
          position: 'relative',
          height: '55vh',
          backgroundImage: 'url(https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=1920&q=80)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          display: 'flex',
          alignItems: 'flex-end',
        }}
      >
        <div style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.55)' }} />
        <div className="container" style={{ position: 'relative', zIndex: 1, paddingBottom: '4rem' }}>
          <span
            style={{
              display: 'inline-block',
              fontSize: '0.7rem',
              fontWeight: 600,
              letterSpacing: '0.16em',
              textTransform: 'uppercase',
              color: 'rgba(255,255,255,0.5)',
              marginBottom: '1rem',
              borderLeft: '2px solid var(--brown-warm)',
              paddingLeft: '10px',
            }}
          >
            Ons verhaal
          </span>
          <h1
            style={{
              fontFamily: "var(--font-display)",
              fontSize: 'clamp(2.2rem, 5vw, 3.8rem)',
              fontWeight: 700,
              color: 'var(--white)',
              letterSpacing: '-0.02em',
              marginBottom: 0,
              lineHeight: 1.15,
            }}
          >
            Over Oadsy
          </h1>
        </div>
      </div>

      {/* Story */}
      <div className="container" style={{ padding: '6rem 0' }}>
        <div className="row g-5 align-items-center">
          <div className="col-12 col-md-6">
            <img
              src="https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=800&q=80"
              alt="Oadsy product"
              style={{ width: '100%', aspectRatio: '4/3', objectFit: 'cover', borderRadius: '2px' }}
            />
          </div>
          <div className="col-12 col-md-6">
            <span className="section-label">Ons verhaal</span>
            <h2
              style={{
                fontFamily: "var(--font-display)",
                fontSize: 'clamp(1.7rem, 3vw, 2.4rem)',
                marginBottom: '1.5rem',
                lineHeight: 1.2,
                letterSpacing: '-0.02em',
              }}
            >
              Luxe geur voor elke rit
            </h2>
            <p style={{ color: 'var(--gray-500)', lineHeight: 1.8, marginBottom: '1rem', fontSize: '0.95rem' }}>
              Oadsy is geboren uit een eenvoudige vraag: waarom zijn luchtverfrisers voor de auto
              altijd zo goedkoop en plastic? We vonden dat rijden een luxueuze ervaring verdient.
            </p>
            <p style={{ color: 'var(--gray-500)', lineHeight: 1.8, marginBottom: '1rem', fontSize: '0.95rem' }}>
              Ons team van geurspecialisten en ontwerpers heeft maanden gewerkt aan de perfecte
              combinatie: een elegante houten houder gecombineerd met premium parfums.
            </p>
            <p style={{ color: 'var(--gray-500)', lineHeight: 1.8, marginBottom: '2.5rem', fontSize: '0.95rem' }}>
              Vandaag genieten duizenden Nederlanders en Belgen dagelijks van hun Oadsy geur.
              Elke rit als een kleine luxe ervaring.
            </p>
            <Link to="/shop" className="btn-primary">
              Ontdek onze producten
            </Link>
          </div>
        </div>
      </div>

      {/* Values */}
      <div style={{ background: 'var(--black)', padding: '6rem 0' }}>
        <div className="container">
          <div className="text-center mb-5">
            <span className="section-label-light">Waar we voor staan</span>
            <h2
              style={{
                fontFamily: "var(--font-display)",
                fontSize: 'clamp(1.75rem, 3vw, 2.5rem)',
                color: 'var(--white)',
                marginBottom: 0,
                letterSpacing: '-0.02em',
              }}
            >
              Onze waarden
            </h2>
          </div>
          <div className="row g-4 mt-2">
            {values.map((v, i) => (
              <div key={i} className="col-12 col-md-4">
                <div style={{ borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '2rem', height: '100%' }}>
                  <p
                    style={{
                      fontFamily: "var(--font-display)",
                      fontSize: '1.15rem',
                      fontWeight: 600,
                      color: 'var(--white)',
                      marginBottom: '0.75rem',
                    }}
                  >
                    {v.title}
                  </p>
                  <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: '0.9rem', lineHeight: 1.75, margin: 0 }}>
                    {v.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA */}
      <div className="text-center" style={{ padding: '6rem 1rem', background: 'var(--off-white)' }}>
        <h2
          style={{
            fontFamily: "var(--font-display)",
            fontSize: 'clamp(1.8rem, 3vw, 2.6rem)',
            marginBottom: '1rem',
            letterSpacing: '-0.02em',
          }}
        >
          Klaar om te ervaren?
        </h2>
        <p style={{ color: 'var(--gray-500)', marginBottom: '2.5rem', maxWidth: '380px', margin: '0 auto 2.5rem', fontSize: '0.95rem', lineHeight: 1.7 }}>
          Ontdek welke geur het best bij jou past via onze geurquiz.
        </p>
        <div className="d-flex justify-content-center gap-3 flex-wrap">
          <Link to="/geurquiz" className="btn-primary">Doe de geurquiz</Link>
          <Link to="/shop" className="btn-secondary">Bekijk collectie</Link>
        </div>
      </div>
    </main>
  );
}
