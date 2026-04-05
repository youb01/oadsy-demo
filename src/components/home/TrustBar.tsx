import { FiTruck, FiRefreshCw, FiShield, FiStar } from 'react-icons/fi';

const items = [
  { icon: <FiStar      size={13} />, text: '700+ tevreden klanten' },
  { icon: <FiTruck     size={13} />, text: 'Gratis verzending v.a. €50' },
  { icon: <FiRefreshCw size={13} />, text: '30 dagen bedenktijd' },
  { icon: <FiShield    size={13} />, text: 'Veilig betalen' },
];

export default function TrustBar() {
  return (
    <div style={{ background: 'var(--off-white)', borderBottom: '1px solid var(--gray-100)', padding: '13px 0' }}>
      <div className="container">
        <div
          style={{
            display: 'flex',
            justifyContent: 'center',
            flexWrap: 'wrap',
            gap: '2.5rem',
          }}
        >
          {items.map((item, i) => (
            <div
              key={i}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '7px',
                fontSize: '0.75rem',
                fontWeight: 600,
                letterSpacing: '0.04em',
                color: 'var(--gray-600)',
              }}
            >
              <span style={{ color: 'var(--brown-warm)' }}>{item.icon}</span>
              {item.text}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
