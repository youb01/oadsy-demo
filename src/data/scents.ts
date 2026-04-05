import { Scent } from '../types';

export const scents: Scent[] = [
  {
    id: 'savage',
    name: 'Savage',
    description: 'Een wilde, krachtige geur met houtachtige en kruidachtige tonen. Bergamot opent fris en scherp, gevolgd door lavendel die rust brengt — afgerond door diepe, aardse cederhout.',
    notes: ['Bergamot', 'Lavendel', 'Cederhout'],
    color: '#2D4A3E',
    emoji: '🌿',
    image: 'https://images.unsplash.com/photo-1542273917363-3b1817f69a2d?w=400&q=80',
    character: 'Houtachtig',
    strength: 4,
  },
  {
    id: 'la-vie-est-belle',
    name: 'La Vie est Belle',
    description: 'Een zoete, romantische geur met bloemige en vanille tonen. Iris voegt een poederachtige elegantie toe, verdiept door warme vanille en het aardse karakter van patchouli.',
    notes: ['Iris', 'Vanille', 'Patchouli'],
    color: '#D4A5A5',
    emoji: '🌸',
    image: 'https://images.unsplash.com/photo-1490750967868-88df5691cc33?w=400&q=80',
    character: 'Bloemig',
    strength: 3,
  },
  {
    id: 'arabian-tonka',
    name: 'Arabian Tonka',
    description: 'Exotische tonkaboon en oud roepen een mystieke oosterse sfeer op. Rijke en diepe amber rondt de geur af tot een onvergetelijke sillage.',
    notes: ['Tonkaboon', 'Oud', 'Amber'],
    color: '#8B6347',
    emoji: '🏺',
    image: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=400&q=80',
    character: 'Oriëntaals',
    strength: 5,
  },
  {
    id: 'amber',
    name: 'Amber',
    description: 'Een warm en sensuele geur met gouden en harsachtige tonen. Sandelhout voegt een romige diepte toe, terwijl musk de geur lang aanwezig houdt op de huid.',
    notes: ['Amber', 'Sandelhout', 'Musk'],
    color: '#D4A017',
    emoji: '✨',
    image: 'https://images.unsplash.com/photo-1574169208507-84376144848b?w=400&q=80',
    character: 'Warm & Sensueel',
    strength: 4,
  },
  {
    id: 'infrared-spice',
    name: 'Infrared Spice',
    description: 'Pittig en warm, met een diepte van exotische kruiden. Kruidnagel en kaneel creëren een vurige openingsact, gedragen door de droge warmte van cederhout.',
    notes: ['Kruidnagel', 'Kaneel', 'Cederhout'],
    color: '#8B2635',
    emoji: '🌶',
    image: 'https://images.unsplash.com/photo-1601050690117-94f5f6fa8bd7?w=400&q=80',
    character: 'Kruidig',
    strength: 5,
  },
  {
    id: 'flora',
    name: 'Flora',
    description: 'Fris en bloemig, als een lenteweide in de vroege ochtend. Roos en jasmijn bloeien luchtig op, verankerd door het rokerige, aardse karakter van vetiver.',
    notes: ['Roos', 'Jasmijn', 'Vetiver'],
    color: '#9B7EBD',
    emoji: '🌺',
    image: 'https://images.unsplash.com/photo-1508610048659-a06b669e3321?w=400&q=80',
    character: 'Fris & Bloemig',
    strength: 2,
  },
];

export const getScentById = (id: string): Scent | undefined => {
  return scents.find((s) => s.id === id);
};
