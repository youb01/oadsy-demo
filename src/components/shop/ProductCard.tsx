import { Link } from 'react-router-dom';
import { FiStar } from 'react-icons/fi';
import { Product } from '../../types';
import { scents } from '../../data/scents';
import { useCart } from '../../context/CartContext';

interface ProductCardProps {
  product: Product;
  selectedScentId?: string;
}

export default function ProductCard({ product, selectedScentId }: ProductCardProps) {
  const { addItem, openCart } = useCart();
  const defaultScent = selectedScentId
    ? scents.find((s) => s.id === selectedScentId)
    : scents.find((s) => product.availableScents.includes(s.id));

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (!product.inStock || !defaultScent) return;
    addItem({
      id: `${product.id}-${defaultScent.id}-${Date.now()}`,
      productId:   product.id,
      productName: product.name,
      scentId:     defaultScent.id,
      scentName:   defaultScent.name,
      quantity:    1,
      bundleSize:  1,
      price:       product.price,
      image:       product.images[0],
    });
    openCart();
  };

  const badgeClass =
    product.badge === 'SALE'       ? 'badge-sale'       :
    product.badge === 'BESTSELLER' ? 'badge-bestseller' :
    product.badge === 'NIEUW'      ? 'badge-nieuw'      :
    (!product.inStock)             ? 'badge-uitverkocht': '';

  const displayBadge = !product.inStock ? 'UITVERKOCHT' : product.badge;

  return (
    <Link to={`/product/${product.slug}`} style={{ display: 'block', textDecoration: 'none' }}>
      <div className="product-card">
        {/* Image */}
        <div className="product-image-wrap">
          {displayBadge && (
            <span className={`product-badge ${badgeClass}`}>{displayBadge}</span>
          )}
          {!product.inStock && (
            <div className="out-of-stock-overlay">
              <span className="out-of-stock-label">Uitverkocht</span>
            </div>
          )}
          <img src={product.images[0]} alt={product.name} loading="lazy" />

          {/* Quick-add overlay */}
          {product.inStock && (
            <button
              className="quick-add-overlay"
              onClick={handleAddToCart}
              aria-label={`${product.name} toevoegen`}
            >
              + In winkelwagen
            </button>
          )}
        </div>

        {/* Info */}
        <div style={{ paddingTop: '0.9rem' }}>
          {/* Rating */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '5px', marginBottom: '0.35rem' }}>
            {[1,2,3,4,5].map((i) => (
              <FiStar
                key={i}
                size={11}
                fill={i <= Math.round(product.rating) ? '#C8993A' : 'none'}
                stroke="#C8993A"
              />
            ))}
            <span style={{ fontSize: '0.72rem', color: 'var(--gray-400)', marginLeft: '2px' }}>
              ({product.reviewCount})
            </span>
          </div>

          {/* Name */}
          <p
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: '1.05rem',
              fontWeight: 500,
              color: 'var(--black)',
              lineHeight: 1.3,
              marginBottom: '0.3rem',
            }}
          >
            {product.name}
          </p>

          {/* Price */}
          <div style={{ display: 'flex', alignItems: 'baseline', gap: '8px' }}>
            <span style={{ fontSize: '0.9rem', fontWeight: 600, color: 'var(--black)' }}>
              €{product.price.toFixed(2).replace('.', ',')}
            </span>
            {product.originalPrice && (
              <span style={{ fontSize: '0.8rem', color: 'var(--gray-200)', textDecoration: 'line-through' }}>
                €{product.originalPrice.toFixed(2).replace('.', ',')}
              </span>
            )}
          </div>
        </div>
      </div>
    </Link>
  );
}
