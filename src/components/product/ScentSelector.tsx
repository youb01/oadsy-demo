import { scents } from '../../data/scents';
import { NoteIcon } from './NoteIcon';

interface ScentSelectorProps {
  availableScentIds: string[];
  quantities:        Record<string, number>;
  onQuantityChange:  (id: string, qty: number) => void;
  onFocus:           (id: string) => void;
}

export default function ScentSelector({
  availableScentIds,
  quantities,
  onQuantityChange,
  onFocus,
}: ScentSelectorProps) {
  const availableScents = scents.filter((s) => availableScentIds.includes(s.id));

  return (
    <div>
      <p className="selector-label">Selecteer je geur(en)</p>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
        {availableScents.map((scent) => {
          const qty = quantities[scent.id] ?? 0;
          const isActive = qty > 0;

          return (
            <div
              key={scent.id}
              className={`scent-card${isActive ? ' selected' : ''}`}
              onClick={() => onFocus(scent.id)}
            >
              {/* Scent image */}
              <img
                className="scent-card-img"
                src={scent.image}
                alt={scent.name}
                loading="lazy"
              />

              {/* Name + character + note icons */}
              <div className="scent-card-body">
                <div className="scent-card-header">
                  <p className="scent-card-name">{scent.name}</p>
                  <span className="scent-card-character">{scent.character}</span>
                </div>
                <div className="scent-notes-icons">
                  {scent.notes.map((note) => (
                    <div key={note} className="scent-note-icon-wrap">
                      <NoteIcon note={note} size={22} />
                      <span className="scent-note-label">{note}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Quantity control */}
              <div className="qty-control" onClick={(e) => e.stopPropagation()}>
                <button
                  className="qty-btn qty-btn-minus"
                  disabled={qty === 0}
                  onClick={() => {
                    onQuantityChange(scent.id, qty - 1);
                    onFocus(scent.id);
                  }}
                  aria-label={`Minder ${scent.name}`}
                >
                  −
                </button>
                <span className="qty-value">{qty}</span>
                <button
                  className="qty-btn qty-btn-plus"
                  onClick={() => {
                    onQuantityChange(scent.id, qty + 1);
                    onFocus(scent.id);
                  }}
                  aria-label={`Meer ${scent.name}`}
                >
                  +
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
