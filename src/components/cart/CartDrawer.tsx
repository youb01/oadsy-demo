import { FiX, FiPlus, FiMinus, FiTrash2 } from 'react-icons/fi';
import { Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext';

export default function CartDrawer() {
  const { items, isOpen, closeCart, removeItem, updateQuantity, totalPrice, totalItems } = useCart();

  return (
    <>
      <div className={`cart-overlay${isOpen ? ' open' : ''}`} onClick={closeCart} />

      <div className={`cart-drawer${isOpen ? ' open' : ''}`}>
        {/* Header */}
        <div
          className="d-flex justify-content-between align-items-center px-4 py-3"
          style={{ borderBottom: '1px solid var(--gray-100)', flexShrink: 0 }}
        >
          <div>
            <h5 style={{ fontFamily: 'var(--font-display)', fontStyle: 'italic', margin: 0, fontSize: '1.15rem', letterSpacing: '-0.01em' }}>
              Winkelwagen
            </h5>
            {totalItems > 0 && (
              <p style={{ fontSize: '0.75rem', color: 'var(--gray-500)', margin: 0 }}>
                {totalItems} {totalItems === 1 ? 'item' : 'items'}
              </p>
            )}
          </div>
          <button
            onClick={closeCart}
            style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--black)', padding: '4px', display: 'flex', alignItems: 'center' }}
            aria-label="Sluiten"
          >
            <FiX size={20} />
          </button>
        </div>

        {/* Items */}
        <div style={{ flex: 1, overflowY: 'auto', padding: '1.25rem' }}>
          {items.length === 0 ? (
            <div className="text-center py-5">
              <p style={{ color: 'var(--gray-500)', marginBottom: '1.5rem', fontSize: '0.9rem' }}>
                Je winkelwagen is leeg
              </p>
              <Link to="/shop" className="btn-primary" onClick={closeCart} style={{ fontSize: '0.82rem', padding: '11px 24px' }}>
                Bekijk collectie
              </Link>
            </div>
          ) : (
            <div className="d-flex flex-column gap-3">
              {items.map((item) => (
                <div
                  key={item.id}
                  className="d-flex gap-3 align-items-start"
                  style={{ borderBottom: '1px solid var(--gray-100)', paddingBottom: '1rem' }}
                >
                  {/* Image */}
                  <div
                    style={{
                      width: '68px', height: '68px', flexShrink: 0,
                      background: 'var(--gray-50)', borderRadius: '2px',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                    }}
                  >
                    <img
                      src={item.image}
                      alt={item.productName}
                      style={{ width: '100%', height: '100%', objectFit: 'contain', padding: '6px' }}
                    />
                  </div>

                  {/* Info */}
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <p style={{ fontSize: '0.875rem', fontWeight: 600, margin: '0 0 2px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                      {item.productName}
                    </p>
                    <p style={{ fontSize: '0.775rem', color: 'var(--gray-500)', margin: '0 0 10px' }}>
                      {item.scentName}{item.bundleSize > 1 && ` · ${item.bundleSize}-pack`}
                    </p>

                    <div className="d-flex justify-content-between align-items-center">
                      {/* Quantity */}
                      <div
                        className="d-flex align-items-center gap-2"
                        style={{ border: '1px solid var(--gray-100)', borderRadius: '2px', padding: '2px 8px' }}
                      >
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--black)', display: 'flex', padding: '2px' }}
                          aria-label="Minder"
                        >
                          <FiMinus size={13} />
                        </button>
                        <span style={{ fontSize: '0.85rem', fontWeight: 600, minWidth: '16px', textAlign: 'center' }}>
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--black)', display: 'flex', padding: '2px' }}
                          aria-label="Meer"
                        >
                          <FiPlus size={13} />
                        </button>
                      </div>

                      <div className="d-flex align-items-center gap-2">
                        <span style={{ fontSize: '0.9rem', fontWeight: 700, color: 'var(--black)' }}>
                          €{(item.price * item.quantity).toFixed(2).replace('.', ',')}
                        </span>
                        <button
                          onClick={() => removeItem(item.id)}
                          style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--gray-300)', display: 'flex', padding: '2px' }}
                          aria-label="Verwijderen"
                        >
                          <FiTrash2 size={14} />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div style={{ borderTop: '1px solid var(--gray-100)', padding: '1.25rem', flexShrink: 0, background: 'var(--white)' }}>
            <div className="d-flex justify-content-between align-items-center mb-1">
              <span style={{ fontWeight: 500, fontSize: '0.9rem' }}>Subtotaal</span>
              <span style={{ fontSize: '1.05rem', fontWeight: 700 }}>
                €{totalPrice.toFixed(2).replace('.', ',')}
              </span>
            </div>
            <p style={{ fontSize: '0.75rem', color: 'var(--gray-500)', marginBottom: '1.25rem' }}>
              Verzendkosten worden berekend bij het afrekenen
            </p>
            <button className="btn-primary w-100" style={{ fontSize: '0.875rem', padding: '14px', marginBottom: '8px' }} onClick={closeCart}>
              Afrekenen
            </button>
            <button className="btn-secondary w-100" style={{ fontSize: '0.82rem', padding: '10px' }} onClick={closeCart}>
              Verder winkelen
            </button>
          </div>
        )}
      </div>
    </>
  );
}
