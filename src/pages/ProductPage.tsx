import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { FiStar, FiChevronRight, FiCheck } from 'react-icons/fi';
import { motion } from 'framer-motion';
import { products, navullingBundles, getProductBySlug } from '../data/products';
import { getScentById } from '../data/scents';
import { useCart } from '../context/CartContext';
import ProductImages from '../components/product/ProductImages';
import ScentSelector from '../components/product/ScentSelector';
import ProductCard from '../components/shop/ProductCard';

/* ── Strength label ──────────────────────────── */
function strengthLabel(level: number): string {
  if (level <= 1) return 'Subtiel';
  if (level <= 2) return 'Licht';
  if (level <= 3) return 'Gematigd';
  if (level <= 4) return 'Krachtig';
  return 'Intens';
}

/* ── Star rating ─────────────────────────────── */
function StarRating({ rating, count }: { rating: number; count: number }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '1rem' }}>
      <div style={{ display: 'flex', gap: '2px' }}>
        {[1, 2, 3, 4, 5].map((i) => (
          <FiStar
            key={i}
            size={13}
            fill={i <= Math.round(rating) ? '#C8993A' : 'none'}
            stroke="#C8993A"
          />
        ))}
      </div>
      <span style={{ fontSize: '0.78rem', color: 'var(--gray-400)', letterSpacing: '0.02em' }}>
        {rating} · {count} beoordelingen
      </span>
    </div>
  );
}

/* ── Bundle row ──────────────────────────────── */
function BundleRow({
  bundles,
  selectedId,
  onSelect,
}: {
  bundles: typeof navullingBundles;
  selectedId: string;
  onSelect: (id: string) => void;
}) {
  return (
    <div>
      <p
        style={{
          fontSize: '0.68rem',
          fontWeight: 700,
          letterSpacing: '0.12em',
          textTransform: 'uppercase',
          color: 'var(--gray-400)',
          marginBottom: '0.875rem',
        }}
      >
        Kies je bundel
      </p>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
        {bundles.map((bundle) => {
          const selected = selectedId === bundle.id;
          return (
            <button
              key={bundle.id}
              onClick={() => onSelect(bundle.id)}
              style={{
                position: 'relative',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                padding: '13px 16px',
                border: `1px solid ${selected ? 'var(--black)' : 'var(--gray-100)'}`,
                borderRadius: '2px',
                background: selected ? 'var(--off-white)' : 'var(--white)',
                cursor: 'pointer',
                transition: 'border-color 0.2s, background 0.2s',
                textAlign: 'left',
                width: '100%',
              }}
            >
              {bundle.badge && (
                <span
                  style={{
                    position: 'absolute',
                    top: '-9px',
                    left: '50%',
                    transform: 'translateX(-50%)',
                    background: 'var(--black)',
                    color: 'var(--white)',
                    fontSize: '0.58rem',
                    fontWeight: 700,
                    letterSpacing: '0.1em',
                    textTransform: 'uppercase',
                    padding: '2px 10px',
                    borderRadius: '20px',
                    whiteSpace: 'nowrap',
                  }}
                >
                  {bundle.badge}
                </span>
              )}
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                {/* Radio */}
                <div
                  style={{
                    width: '18px',
                    height: '18px',
                    borderRadius: '50%',
                    border: `1.5px solid ${selected ? 'var(--black)' : 'var(--gray-200)'}`,
                    background: selected ? 'var(--black)' : 'var(--white)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                    transition: 'all 0.2s',
                  }}
                >
                  {selected && <div style={{ width: '7px', height: '7px', borderRadius: '50%', background: 'white' }} />}
                </div>
                <div>
                  <p style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--black)', margin: 0 }}>
                    {bundle.label}
                  </p>
                  {bundle.savingsPercent > 0 && (
                    <p style={{ fontSize: '0.72rem', color: 'var(--gray-400)', margin: '1px 0 0' }}>
                      Bespaar {bundle.savingsPercent}% · €{(bundle.originalPrice - bundle.price).toFixed(2).replace('.', ',')} korting
                    </p>
                  )}
                </div>
              </div>
              <div style={{ textAlign: 'right' }}>
                <p style={{ fontSize: '0.9rem', fontWeight: 700, color: 'var(--black)', margin: 0 }}>
                  €{bundle.price.toFixed(2).replace('.', ',')}
                </p>
                {bundle.savingsPercent > 0 && (
                  <p style={{ fontSize: '0.72rem', color: 'var(--gray-200)', textDecoration: 'line-through', margin: '1px 0 0' }}>
                    €{bundle.originalPrice.toFixed(2).replace('.', ',')}
                  </p>
                )}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════ */
export default function ProductPage() {
  const { slug } = useParams<{ slug: string }>();
  const product = slug ? getProductBySlug(slug) : undefined;

  const defaultScentId = product?.availableScents[0] ?? '';
  const [scentQuantities,  setScentQuantities]  = useState<Record<string, number>>({});
  const [focusedScentId,   setFocusedScentId]   = useState(defaultScentId);
  const [selectedBundleId, setSelectedBundleId] = useState('single');
  const [added,            setAdded]            = useState(false);

  const { addItem, openCart } = useCart();

  if (!product) {
    return (
      <main className="container" style={{ paddingTop: '6rem', paddingBottom: '6rem', textAlign: 'center' }}>
        <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', marginBottom: '1rem' }}>
          Product niet gevonden
        </h2>
        <Link to="/shop" className="btn-primary" style={{ display: 'inline-flex', marginTop: '1rem' }}>
          Terug naar shop
        </Link>
      </main>
    );
  }

  const focusedScent   = getScentById(focusedScentId);
  const selectedBundle = product.type === 'navulling'
    ? navullingBundles.find((b) => b.id === selectedBundleId)
    : null;

  const currentPrice         = selectedBundle ? selectedBundle.price         : product.price;
  const currentOriginalPrice = selectedBundle ? selectedBundle.originalPrice : product.originalPrice;
  const discount             = currentOriginalPrice
    ? Math.round((1 - currentPrice / currentOriginalPrice) * 100) : 0;

  const totalSelected = Object.values(scentQuantities).reduce((a, b) => a + b, 0);

  const handleQuantityChange = (id: string, qty: number) => {
    setScentQuantities((prev) => ({ ...prev, [id]: Math.max(0, qty) }));
  };

  const handleAddToCart = () => {
    if (!product.inStock || totalSelected === 0) return;
    const ts = Date.now();
    Object.entries(scentQuantities).forEach(([scentId, qty]) => {
      if (qty <= 0) return;
      const scent = getScentById(scentId);
      if (!scent) return;
      addItem({
        id:          `${product.id}-${scentId}-${selectedBundleId}-${ts}`,
        productId:   product.id,
        productName: product.name,
        scentId,
        scentName:   scent.name,
        quantity:    qty,
        bundleSize:  selectedBundle ? selectedBundle.quantity : 1,
        price:       currentPrice,
        image:       product.images[0],
      });
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
    openCart();
  };

  const related = products.filter((p) => p.id !== product.id).slice(0, 4);

  return (
    <main style={{ background: 'var(--white)' }}>

      {/* ── Breadcrumb ────────────────────────── */}
      <div style={{ borderBottom: '1px solid var(--gray-100)', padding: '0.875rem 0' }}>
        <div className="container">
          <nav style={{ display: 'flex', alignItems: 'center', gap: '5px', fontSize: '0.75rem', color: 'var(--gray-400)' }}>
            <Link to="/" style={{ color: 'var(--gray-400)' }}>Home</Link>
            <FiChevronRight size={12} />
            <Link to="/shop" style={{ color: 'var(--gray-400)' }}>Shop</Link>
            <FiChevronRight size={12} />
            <span style={{ color: 'var(--black)' }}>{product.name}</span>
          </nav>
        </div>
      </div>

      {/* ── Product layout ─────────────────────── */}
      <div className="container" style={{ paddingTop: '3rem', paddingBottom: '5rem' }}>
        <div className="row g-4 g-lg-5">

          {/* LEFT: Images ─────────────────────── */}
          <div className="col-12 col-md-6 col-lg-7">
            <div style={{ position: 'sticky', top: '80px' }}>
              <ProductImages images={product.images} productName={product.name} />
            </div>
          </div>

          {/* RIGHT: Info ──────────────────────── */}
          <div className="col-12 col-md-6 col-lg-5">

            {/* Type tag */}
            <span
              style={{
                fontSize: '0.65rem',
                fontWeight: 700,
                letterSpacing: '0.14em',
                textTransform: 'uppercase',
                color: 'var(--brown-warm)',
                display: 'block',
                marginBottom: '0.625rem',
              }}
            >
              {product.type === 'starter-kit' ? 'Starter Kit' : 'Navulling'}
            </span>

            <StarRating rating={product.rating} count={product.reviewCount} />

            {/* Name */}
            <h1
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(1.9rem, 3vw, 2.6rem)',
                fontWeight: 500,
                lineHeight: 1.08,
                letterSpacing: '-0.025em',
                marginBottom: '1.25rem',
              }}
            >
              {product.name}
            </h1>

            {/* Price */}
            <div style={{ display: 'flex', alignItems: 'baseline', gap: '12px', flexWrap: 'wrap', marginBottom: '0.5rem' }}>
              <span style={{ fontFamily: 'var(--font-display)', fontSize: '2.1rem', fontWeight: 600, letterSpacing: '-0.03em', color: 'var(--black)' }}>
                €{currentPrice.toFixed(2).replace('.', ',')}
              </span>
              {currentOriginalPrice && (
                <span style={{ fontSize: '1rem', color: 'var(--gray-200)', textDecoration: 'line-through' }}>
                  €{currentOriginalPrice.toFixed(2).replace('.', ',')}
                </span>
              )}
              {discount > 0 && (
                <span style={{ fontSize: '0.7rem', fontWeight: 700, letterSpacing: '0.06em', background: 'var(--black)', color: 'var(--white)', padding: '3px 8px', borderRadius: '1px' }}>
                  −{discount}%
                </span>
              )}
            </div>
            <p style={{ fontSize: '0.75rem', color: 'var(--gray-400)', marginBottom: '1.5rem' }}>
              Incl. btw · Gratis verzending v.a. €50
            </p>

            {/* Short description */}
            <p style={{ fontSize: '0.9rem', color: 'var(--gray-600)', lineHeight: 1.75, marginBottom: '2rem' }}>
              {product.shortDescription}
            </p>

            {/* Divider */}
            <div style={{ borderTop: '1px solid var(--gray-100)', marginBottom: '1.75rem' }} />

            {/* Scent selector */}
            <div style={{ marginBottom: '1.75rem' }}>
              <ScentSelector
                availableScentIds={product.availableScents}
                quantities={scentQuantities}
                onQuantityChange={handleQuantityChange}
                onFocus={setFocusedScentId}
              />
            </div>

            {/* Bundle selector (navulling) */}
            {product.type === 'navulling' && (
              <>
                <div style={{ borderTop: '1px solid var(--gray-100)', marginBottom: '1.75rem' }} />
                <div style={{ marginBottom: '1.75rem' }}>
                  <BundleRow
                    bundles={navullingBundles}
                    selectedId={selectedBundleId}
                    onSelect={setSelectedBundleId}
                  />
                </div>
              </>
            )}

            {/* Starter kit tip */}
            {product.type === 'starter-kit' && (
              <p style={{ fontSize: '0.8rem', color: 'var(--gray-400)', marginBottom: '1.75rem' }}>
                Voeg later navullingen toe en bespaar tot 35%.{' '}
                <Link to="/product/navulling" style={{ color: 'var(--black)', fontWeight: 600, textDecoration: 'underline', textUnderlineOffset: '3px' }}>
                  Bekijk navullingen
                </Link>
              </p>
            )}

            {/* ── CTA ───────────────────────────── */}
            <motion.button
              className="btn-primary w-100"
              style={{ fontSize: '0.8rem', padding: '18px 24px', letterSpacing: '0.12em', marginBottom: '1.25rem' }}
              onClick={handleAddToCart}
              disabled={!product.inStock || totalSelected === 0}
              whileTap={product.inStock && totalSelected > 0 ? { scale: 0.985 } : undefined}
            >
              {!product.inStock
                ? 'Uitverkocht'
                : added
                ? `✓ ${totalSelected} ${totalSelected === 1 ? 'item' : 'items'} toegevoegd`
                : totalSelected === 0
                ? 'Selecteer een geur'
                : `Voeg ${totalSelected} ${totalSelected === 1 ? 'item' : 'items'} toe`}
            </motion.button>

            {/* ── Trust row — NO box, just clean inline text ── */}
            <div
              style={{
                display: 'flex',
                justifyContent: 'center',
                gap: '0',
                flexWrap: 'wrap',
                marginBottom: '2.5rem',
              }}
            >
              {[
                '30 dagen bedenktijd',
                'Gratis verzending v.a. €50',
                'Veilig betalen',
              ].map((item, i, arr) => (
                <span
                  key={item}
                  style={{
                    fontSize: '0.72rem',
                    color: 'var(--gray-400)',
                    padding: '0 10px',
                    borderRight: i < arr.length - 1 ? '1px solid var(--gray-100)' : 'none',
                    lineHeight: 1,
                  }}
                >
                  {item}
                </span>
              ))}
            </div>

            {/* ── Divider ─────────────────────── */}
            <div style={{ borderTop: '1px solid var(--gray-100)', marginBottom: '2rem' }} />

            {/* ── Wat zit erin ────────────────── */}
            <div style={{ marginBottom: '2rem' }}>
              <p className="selector-label">Wat zit erin</p>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {product.features.map((f, i) => (
                  <li
                    key={i}
                    style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', fontSize: '0.875rem', color: 'var(--gray-600)', lineHeight: 1.55 }}
                  >
                    <FiCheck
                      size={14}
                      style={{ color: 'var(--black)', flexShrink: 0, marginTop: '3px' }}
                    />
                    {f}
                  </li>
                ))}
              </ul>
            </div>

            {/* ── Geuromschrijving + Geursterkte ── */}
            {focusedScent && (
              <>
                {/* Geuromschrijving */}
                <div style={{ borderTop: '1px solid var(--gray-100)', paddingTop: '1.75rem', marginBottom: '1.75rem' }}>
                  <p className="selector-label">Geuromschrijving</p>
                  <p
                    style={{
                      fontFamily: 'var(--font-display)',
                      fontSize: '1.05rem',
                      fontWeight: 400,
                      color: 'var(--gray-800)',
                      lineHeight: 1.7,
                      letterSpacing: '0.01em',
                      marginBottom: '0.875rem',
                    }}
                  >
                    {focusedScent.description}
                  </p>
                  <div className="scent-desc-tags">
                    {focusedScent.notes.map((note) => (
                      <span key={note} className="scent-desc-tag">{note}</span>
                    ))}
                  </div>
                </div>

                {/* Geursterkte */}
                <div style={{ borderTop: '1px solid var(--gray-100)', paddingTop: '1.75rem' }}>
                  <p className="selector-label">Geursterkte</p>
                  <div className="strength-track">
                    {[1, 2, 3, 4, 5].map((i) => (
                      <div
                        key={i}
                        className={`strength-segment ${i <= focusedScent.strength ? 'filled' : 'empty'}`}
                      />
                    ))}
                  </div>
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      fontSize: '0.65rem',
                      letterSpacing: '0.05em',
                    }}
                  >
                    <span style={{ color: 'var(--gray-400)', textTransform: 'uppercase' }}>Subtiel</span>
                    <span
                      style={{
                        fontWeight: 700,
                        fontSize: '0.68rem',
                        letterSpacing: '0.08em',
                        textTransform: 'uppercase',
                        color: 'var(--black)',
                      }}
                    >
                      {strengthLabel(focusedScent.strength)}
                    </span>
                    <span style={{ color: 'var(--gray-400)', textTransform: 'uppercase' }}>Intens</span>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>

        {/* ── How it works ─────────────────────── */}
        <div className="product-section-gap" style={{ borderTop: '1px solid var(--gray-100)', marginTop: '5rem', paddingTop: '5rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '3rem', flexWrap: 'wrap', gap: '1rem' }}>
            <div>
              <span className="section-label">Gebruik</span>
              <h2 className="section-heading">Zo werkt het</h2>
            </div>
          </div>
          <div className="row g-4">
            {[
              { n: '01', t: 'Kies je geur',    d: 'Selecteer een van onze 6 premium geuren. Persoonlijk advies? Doe de geurquiz.' },
              { n: '02', t: 'Bevestig de houder', d: 'Plaats de handgemaakte houten houder op jouw voorkeursplek — geen luchtroosters nodig.' },
              { n: '03', t: 'Tot 6 weken genot', d: 'Geniet van een discrete luxe geur bij elke rit. Vervang wanneer je toe bent aan iets nieuws.' },
            ].map((step, i) => (
              <div key={i} className="col-12 col-md-4">
                <div style={{ borderTop: '1px solid var(--gray-100)', paddingTop: '1.75rem', height: '100%' }}>
                  <p style={{ fontFamily: 'var(--font-display)', fontSize: '3.5rem', fontWeight: 400, color: 'var(--gray-100)', lineHeight: 1, marginBottom: '0.875rem', letterSpacing: '-0.03em' }}>
                    {step.n}
                  </p>
                  <p style={{ fontFamily: 'var(--font-display)', fontSize: '1.1rem', fontWeight: 600, marginBottom: '0.6rem', color: 'var(--black)' }}>
                    {step.t}
                  </p>
                  <p style={{ fontSize: '0.875rem', color: 'var(--gray-400)', lineHeight: 1.75 }}>{step.d}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ── Related products ─────────────────── */}
        <div className="product-section-gap" style={{ borderTop: '1px solid var(--gray-100)', marginTop: '5rem', paddingTop: '5rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '2.5rem', flexWrap: 'wrap', gap: '1rem' }}>
            <div>
              <span className="section-label">Meer ontdekken</span>
              <h2 className="section-heading">Dit vind je ook leuk</h2>
            </div>
            <Link to="/shop" style={{ fontSize: '0.72rem', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--black)', borderBottom: '1px solid var(--black)', paddingBottom: '2px' }}>
              Bekijk alles
            </Link>
          </div>
          <div className="row g-3 g-md-4">
            {related.map((p) => (
              <div key={p.id} className="col-6 col-md-3">
                <ProductCard product={p} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
