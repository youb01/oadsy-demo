import { Product, Bundle } from '../types';

const STARTER_KIT_IMG_1 = 'https://images.unsplash.com/photo-1587017539504-67cfbddac569?w=800&q=80';
const STARTER_KIT_IMG_2 = 'https://images.unsplash.com/photo-1583947215259-38e31be8751f?w=800&q=80';
const NAVULLING_IMG = 'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=800&q=80';

const ALL_SCENTS = ['savage', 'la-vie-est-belle', 'arabian-tonka', 'amber', 'infrared-spice', 'flora'];

export const products: Product[] = [
  {
    id: '1',
    slug: 'starter-kit-savage',
    name: 'Starter Kit – Savage',
    type: 'starter-kit',
    price: 18.99,
    originalPrice: 23.99,
    availableScents: ALL_SCENTS,
    images: [STARTER_KIT_IMG_1, STARTER_KIT_IMG_2],
    badge: 'SALE',
    inStock: true,
    rating: 4.9,
    reviewCount: 128,
    shortDescription: 'Houten houder + Savage navulling – de perfecte start.',
    description:
      'De Oadsy Starter Kit bevat een prachtig afgewerkte houten houder en een navulling naar keuze. Savage is een gedurfde, wilde geur met houtachtige bergamot, lavendel en cederhout. Gemaakt om elke rit onvergetelijk te maken.',
    features: [
      'Handgemaakte houten houder van duurzaam hout',
      'Inclusief 1 navulling naar keuze',
      'Lekvrij ontwerp – veilig in elke positie',
      'Tot 6 weken geurintensiteit',
      'Geschikt voor alle auto\'s zonder luchtroosters',
    ],
  },
  {
    id: '2',
    slug: 'starter-kit-la-vie-est-belle',
    name: 'Starter Kit – La Vie est Belle',
    type: 'starter-kit',
    price: 18.99,
    originalPrice: 23.99,
    availableScents: ALL_SCENTS,
    images: [STARTER_KIT_IMG_1, STARTER_KIT_IMG_2],
    inStock: true,
    rating: 4.8,
    reviewCount: 94,
    shortDescription: 'Houten houder + La Vie est Belle navulling.',
    description:
      'De Oadsy Starter Kit met La Vie est Belle – een zoete, romantische geur met iris, vanille en patchouli. De elegante houten houder past in elk interieur en verspreidt een zachte, luxe geur.',
    features: [
      'Handgemaakte houten houder van duurzaam hout',
      'Inclusief 1 navulling naar keuze',
      'Lekvrij ontwerp – veilig in elke positie',
      'Tot 6 weken geurintensiteit',
      'Geschikt voor alle auto\'s zonder luchtroosters',
    ],
  },
  {
    id: '3',
    slug: 'starter-kit-arabian-tonka',
    name: 'Starter Kit – Arabian Tonka',
    type: 'starter-kit',
    price: 16.99,
    originalPrice: 23.95,
    availableScents: ALL_SCENTS,
    images: [STARTER_KIT_IMG_1, STARTER_KIT_IMG_2],
    badge: 'SALE',
    inStock: false,
    rating: 4.9,
    reviewCount: 211,
    shortDescription: 'Houten houder + Arabian Tonka navulling – tijdelijk uitverkocht.',
    description:
      'Arabian Tonka is onze bestseller: exotische tonkaboon, diepe oud en warme amber. De mystieke oosterse bazaar in jouw auto. Tijdelijk niet op voorraad vanwege de enorme populariteit.',
    features: [
      'Handgemaakte houten houder van duurzaam hout',
      'Inclusief 1 navulling naar keuze',
      'Lekvrij ontwerp – veilig in elke positie',
      'Tot 6 weken geurintensiteit',
      'Geschikt voor alle auto\'s zonder luchtroosters',
    ],
  },
  {
    id: '4',
    slug: 'starter-kit-amber',
    name: 'Starter Kit – Amber',
    type: 'starter-kit',
    price: 18.99,
    originalPrice: 23.99,
    availableScents: ALL_SCENTS,
    images: [STARTER_KIT_IMG_1, STARTER_KIT_IMG_2],
    badge: 'BESTSELLER',
    inStock: true,
    rating: 4.9,
    reviewCount: 176,
    shortDescription: 'Houten houder + Amber navulling – warm en sensueel.',
    description:
      'Amber is een warm, sensuele geur met gouden amber, sandelhout en musk. De perfecte begeleider voor lange ritten. De Starter Kit is het ideale cadeau voor elke autoliefhebber.',
    features: [
      'Handgemaakte houten houder van duurzaam hout',
      'Inclusief 1 navulling naar keuze',
      'Lekvrij ontwerp – veilig in elke positie',
      'Tot 6 weken geurintensiteit',
      'Geschikt voor alle auto\'s zonder luchtroosters',
    ],
  },
  {
    id: '5',
    slug: 'navulling',
    name: 'Navulling',
    type: 'navulling',
    price: 13.99,
    originalPrice: 15.99,
    availableScents: ALL_SCENTS,
    images: [NAVULLING_IMG, STARTER_KIT_IMG_1],
    inStock: true,
    rating: 4.8,
    reviewCount: 309,
    shortDescription: 'Navulling voor jouw Oadsy houder – kies je favoriete geur.',
    description:
      'De Oadsy Navulling is compatibel met alle Oadsy houten houders. Kies uit 6 unieke geuren en ververs de geur van je auto wanneer je maar wilt. Beschikbaar in voordelige bundels.',
    features: [
      'Compatibel met alle Oadsy houten houders',
      'Keuze uit 6 premium geuren',
      'Tot 6 weken geurintensiteit per navulling',
      'Milieuvriendelijke verpakking',
      'Beschikbaar in 1, 2, 3 en 4-pack',
    ],
  },
];

export const navullingBundles: Bundle[] = [
  {
    id: 'single',
    label: 'Single pack',
    quantity: 1,
    price: 13.99,
    originalPrice: 15.99,
    savingsPercent: 0,
  },
  {
    id: 'double',
    label: '2-Pack',
    quantity: 2,
    price: 25.99,
    originalPrice: 31.98,
    savingsPercent: 20,
  },
  {
    id: 'triple',
    label: '3-Pack',
    quantity: 3,
    price: 35.99,
    originalPrice: 47.97,
    savingsPercent: 25,
    badge: 'Meest Populair',
  },
  {
    id: 'quad',
    label: '4-Pack',
    quantity: 4,
    price: 41.99,
    originalPrice: 63.96,
    savingsPercent: 35,
    badge: 'Meest Voordelig',
  },
];

export const getProductBySlug = (slug: string): Product | undefined => {
  return products.find((p) => p.slug === slug);
};
