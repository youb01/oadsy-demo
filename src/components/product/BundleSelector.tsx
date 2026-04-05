import { Bundle } from '../../types';

interface BundleSelectorProps {
  bundles: Bundle[];
  selectedBundleId: string;
  onSelect: (id: string) => void;
}

export default function BundleSelector({ bundles, selectedBundleId, onSelect }: BundleSelectorProps) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
      {bundles.map((bundle) => (
        <button
          key={bundle.id}
          className={`bundle-card${selectedBundleId === bundle.id ? ' selected' : ''}`}
          onClick={() => onSelect(bundle.id)}
        >
          {bundle.badge && <span className="bundle-badge">{bundle.badge}</span>}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '12px' }}>
            <div>
              <span style={{ fontWeight: 600, fontSize: '0.9rem', color: 'var(--black)' }}>
                {bundle.label}
              </span>
              {bundle.savingsPercent > 0 && (
                <>
                  <span
                    style={{
                      marginLeft: '8px',
                      fontSize: '0.66rem',
                      fontWeight: 700,
                      color: 'var(--white)',
                      background: 'var(--black)',
                      padding: '2px 6px',
                      borderRadius: '1px',
                      letterSpacing: '0.06em',
                      textTransform: 'uppercase',
                    }}
                  >
                    -{bundle.savingsPercent}%
                  </span>
                  <p style={{ fontSize: '0.75rem', color: 'var(--gray-400)', margin: '2px 0 0' }}>
                    Bespaar €{(bundle.originalPrice - bundle.price).toFixed(2).replace('.', ',')}
                  </p>
                </>
              )}
            </div>
            <div style={{ textAlign: 'right', flexShrink: 0 }}>
              <span style={{ fontWeight: 700, fontSize: '1rem', color: 'var(--black)' }}>
                €{bundle.price.toFixed(2).replace('.', ',')}
              </span>
              {bundle.savingsPercent > 0 && (
                <p style={{ fontSize: '0.75rem', color: 'var(--gray-200)', textDecoration: 'line-through', margin: '2px 0 0' }}>
                  €{bundle.originalPrice.toFixed(2).replace('.', ',')}
                </p>
              )}
            </div>
          </div>
        </button>
      ))}
    </div>
  );
}
