import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import ProductCard from '../shop/ProductCard';
import { products } from '../../data/products';

export default function FeaturedProducts() {
  const featured = products.slice(0, 4);

  return (
    <section style={{ padding: '7rem 0', background: 'var(--white)' }}>
      <div className="container">

        {/* Header */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            marginBottom: '3.5rem',
            gap: '1rem',
            flexWrap: 'wrap',
          }}
        >
          <div>
            <span className="section-label">Collectie</span>
            <h2 className="section-heading" style={{ maxWidth: '420px' }}>
              Meest Geliefde<br /><em>Geuren</em>
            </h2>
          </div>
          <Link
            to="/shop"
            style={{
              fontSize: '0.72rem',
              fontWeight: 700,
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              color: 'var(--black)',
              borderBottom: '1px solid var(--black)',
              paddingBottom: '2px',
              transition: 'opacity 0.2s',
            }}
          >
            Bekijk alles
          </Link>
        </div>

        {/* Grid */}
        <div className="row g-3 g-md-4">
          {featured.map((product, i) => (
            <motion.div
              key={product.id}
              className="col-6 col-md-3"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] as [number,number,number,number], delay: i * 0.08 }}
            >
              <ProductCard product={product} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
