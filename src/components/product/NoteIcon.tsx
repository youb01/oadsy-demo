interface NoteIconProps {
  note: string;
  size?: number;
}

const NOTE_TYPE_MAP: Record<string, string> = {
  Bergamot:   'citrus',
  Lavendel:   'lavender',
  Cederhout:  'tree',
  Sandelhout: 'tree',
  Iris:       'iris',
  Roos:       'rose',
  Jasmijn:    'jasmine',
  Vanille:    'vanilla',
  Musk:       'wave',
  Patchouli:  'leaf',
  Vetiver:    'grass',
  Tonkaboon:  'bean',
  Oud:        'rings',
  Amber:      'gem',
  Kruidnagel: 'clove',
  Kaneel:     'cinnamon',
};

export function NoteIcon({ note, size = 22 }: NoteIconProps) {
  const type = NOTE_TYPE_MAP[note] ?? 'drop';

  const shared = {
    width: size,
    height: size,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.15,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
  };

  switch (type) {

    /* Bergamot — citrus cross-section */
    case 'citrus':
      return (
        <svg {...shared}>
          <circle cx="12" cy="12" r="8.5" />
          <path d="M12 3.5v17M3.5 12h17" />
          <path d="M6 6.5Q9 9.5 12 6.5Q15 3.5 18 6.5" />
          <path d="M6 17.5Q9 14.5 12 17.5Q15 20.5 18 17.5" />
        </svg>
      );

    /* Lavendel — slim upright sprig with pairs of tiny buds */
    case 'lavender':
      return (
        <svg {...shared}>
          <line x1="12" y1="21" x2="12" y2="9" />
          <path d="M12 9 C10.5 7 9 7 8 8" />
          <path d="M12 9 C13.5 7 15 7 16 8" />
          <path d="M12 12.5 C10.5 10.5 9 10.5 8 11.5" />
          <path d="M12 12.5 C13.5 10.5 15 10.5 16 11.5" />
          <path d="M12 16 C10.5 14 9 14 8.5 15" />
          <path d="M12 16 C13.5 14 15 14 15.5 15" />
          <ellipse cx="12" cy="7" rx="1.2" ry="2" />
        </svg>
      );

    /* Cedar / Sandalwood — elegant two-tier pine */
    case 'tree':
      return (
        <svg {...shared}>
          <path d="M12 3L19.5 13.5H4.5L12 3Z" />
          <path d="M12 10L18 18.5H6L12 10Z" />
          <line x1="12" y1="18.5" x2="12" y2="22" />
        </svg>
      );

    /* Iris — three drooping petals with central upright */
    case 'iris':
      return (
        <svg {...shared}>
          <path d="M12 4v16" />
          <path d="M12 10 C9 10 6 12 6 15" />
          <path d="M12 10 C15 10 18 12 18 15" />
          <path d="M12 8 C10.5 6 9 5.5 8 7" />
          <path d="M12 8 C13.5 6 15 5.5 16 7" />
        </svg>
      );

    /* Roos — open rose bloom from above */
    case 'rose':
      return (
        <svg {...shared}>
          <circle cx="12" cy="12" r="2" />
          <path d="M12 10 C11 7 9 6 8 7.5 C7 9 8.5 11 10 10" />
          <path d="M14 12 C17 11 18 9 16.5 8 C15 7 13 8.5 14 10" />
          <path d="M12 14 C13 17 15 18 16 16.5 C17 15 15.5 13 14 14" />
          <path d="M10 12 C7 13 6 15 7.5 16 C9 17 11 15.5 10 14" />
        </svg>
      );

    /* Jasmijn — five-petal star flower */
    case 'jasmine':
      return (
        <svg {...shared}>
          <circle cx="12" cy="12" r="1.8" />
          <ellipse cx="12" cy="6.2" rx="1.4" ry="3" />
          <ellipse cx="17.4" cy="9.6" rx="1.4" ry="3" transform="rotate(72 17.4 9.6)" />
          <ellipse cx="15.3" cy="16.4" rx="1.4" ry="3" transform="rotate(144 15.3 16.4)" />
          <ellipse cx="8.7" cy="16.4" rx="1.4" ry="3" transform="rotate(216 8.7 16.4)" />
          <ellipse cx="6.6" cy="9.6" rx="1.4" ry="3" transform="rotate(288 6.6 9.6)" />
        </svg>
      );

    /* Vanille — slender pod with lengthwise seam */
    case 'vanilla':
      return (
        <svg {...shared}>
          <path d="M9 3C9 3 7.5 5 7.5 12C7.5 18 9 21 9 21" />
          <path d="M15 3C15 3 16.5 5 16.5 12C16.5 18 15 21 15 21" />
          <path d="M9 3C10.5 2 13.5 2 15 3" />
          <path d="M9 21C10.5 22 13.5 22 15 21" />
          <line x1="12" y1="3.5" x2="12" y2="20.5" />
        </svg>
      );

    /* Musk — two elegant water ripple arcs */
    case 'wave':
      return (
        <svg {...shared}>
          <path d="M3 10 C5.5 7 8.5 7 10.5 10 C12.5 13 15.5 13 18 10 C20.5 7 21 7 21 7" />
          <path d="M3 15 C5.5 12 8.5 12 10.5 15 C12.5 18 15.5 18 18 15 C20.5 12 21 12 21 12" />
        </svg>
      );

    /* Patchouli — full rounded leaf with midrib and veins */
    case 'leaf':
      return (
        <svg {...shared}>
          <path d="M12 21C12 21 4.5 16 4.5 9C4.5 5 7.5 3 12 3C16.5 3 19.5 5 19.5 9C19.5 16 12 21 12 21Z" />
          <line x1="12" y1="3" x2="12" y2="21" />
          <path d="M12 10 L8 7" />
          <path d="M12 10 L16 7" />
          <path d="M12 14 L8.5 11" />
          <path d="M12 14 L15.5 11" />
        </svg>
      );

    /* Vetiver — three upright grass blades, slightly fanned */
    case 'grass':
      return (
        <svg {...shared}>
          <path d="M9 21 C9 21 8 15 10 9 C11 6 12 4 12 4" />
          <path d="M12 21 C12 21 12 15 12 9 C12 6 12 4 12 4" />
          <path d="M15 21 C15 21 16 15 14 9 C13 6 12 4 12 4" />
          <path d="M12 14 C10 12 8 13 7 12" />
          <path d="M12 14 C14 12 16 13 17 12" />
        </svg>
      );

    /* Tonkaboon — almond-shaped bean with a gentle seam */
    case 'bean':
      return (
        <svg {...shared}>
          <path d="M12 4C8.5 4 5.5 7 5.5 11.5C5.5 16.5 8.5 20 12 20C15.5 20 18.5 16.5 18.5 11.5C18.5 7 15.5 4 12 4Z" />
          <path d="M10.5 4.5 C9.5 8 10 14 12 19" />
        </svg>
      );

    /* Oud — three concentric circles (wood rings) */
    case 'rings':
      return (
        <svg {...shared}>
          <circle cx="12" cy="12" r="2.5" />
          <circle cx="12" cy="12" r="5.5" />
          <circle cx="12" cy="12" r="8.5" />
        </svg>
      );

    /* Amber — faceted gemstone */
    case 'gem':
      return (
        <svg {...shared}>
          <path d="M12 2L20 9L16 22H8L4 9L12 2Z" />
          <path d="M4 9H20" />
          <path d="M8 9L12 2L16 9" />
          <path d="M8 9L8 22" />
          <path d="M16 9L16 22" />
        </svg>
      );

    /* Kruidnagel — clove spice (stem with bud top) */
    case 'clove':
      return (
        <svg {...shared}>
          <line x1="12" y1="22" x2="12" y2="10" />
          <circle cx="12" cy="7" r="3" />
          <path d="M9 8.5 C7 7 6 5 7 4" />
          <path d="M15 8.5 C17 7 18 5 17 4" />
        </svg>
      );

    /* Kaneel — cinnamon stick / rolled bark */
    case 'cinnamon':
      return (
        <svg {...shared}>
          <path d="M6 5 C6 5 5.5 12 6 19" />
          <path d="M18 5 C18 5 18.5 12 18 19" />
          <path d="M6 5 C8.5 3 15.5 3 18 5" />
          <path d="M6 19 C8.5 21 15.5 21 18 19" />
          {/* rolled spiral lines */}
          <path d="M8 8 C10 7 14 7 16 8" />
          <path d="M8 12 C10 11 14 11 16 12" />
          <path d="M8 16 C10 15 14 15 16 16" />
        </svg>
      );

    default:
      return (
        <svg {...shared}>
          <path d="M12 3L19.5 14.5A7.5 7.5 0 0 1 4.5 14.5L12 3Z" />
        </svg>
      );
  }
}
