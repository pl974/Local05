import type { Service, Achievement, Stat, NavItem } from '../types';

export const NAV_ITEMS: NavItem[] = [
  { id: 'accueil', label: 'Accueil', href: '#accueil' },
  { id: 'services', label: 'Services', href: '#services' },
  { id: 'tarifs', label: 'Tarifs', href: '#tarifs' },
  { id: 'realisations', label: 'Réalisations', href: '#realisations' },
  { id: 'documents', label: 'Documents', href: '#documents' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

export const SERVICES: Service[] = [
  {
    id: 'coworking',
    title: 'Coworking',
    description: 'Espace de travail moderne avec connexion fibre, café gratuit et ambiance conviviale',
    icon: 'laptop',
    features: [
      'Connexion fibre',
      'Café & thé gratuits',
      'Ouvert 8h-17h',
      '8 places disponibles'
    ],
    price: {
      amount: 'À partir de 8€',
      unit: '/ demi-journée'
    },
    category: 'coworking'
  },
  {
    id: 'fablab',
    title: 'FabLab',
    description: 'Imprimantes 3D, graveurs laser et outils de fabrication numérique pour concrétiser vos idées',
    icon: 'cube',
    features: [
      '10 imprimantes 3D',
      '2 graveurs laser',
      'Formation incluse',
      'Assistance technique'
    ],
    price: {
      amount: 'À partir de 1€',
      unit: '/ heure'
    },
    category: 'fablab',
    featured: true
  },
  {
    id: 'impression',
    title: 'Impression Pro',
    description: 'Impression haute qualité jusqu\'au A3, parfaite pour vos documents et reproductions d\'art',
    icon: 'printer',
    features: [
      'Qualité artistique',
      'Format A3',
      'Tarifs accessibles',
      'Service entrepreneurs'
    ],
    price: {
      amount: 'À partir de 5cts',
      unit: '/ page A4'
    },
    category: 'impression'
  },
  {
    id: 'serigraphie',
    title: 'Sérigraphie',
    description: 'Création de textiles personnalisés pour événements, associations et projets artistiques',
    icon: 'shirt',
    features: [
      'Technique pochoir',
      'Peinture écologique',
      'Ateliers collectifs',
      'Séchage rapide'
    ],
    price: {
      amount: 'À partir de 30€',
      unit: '/ demi-journée'
    },
    category: 'serigraphie'
  }
];

export const ACHIEVEMENTS: Achievement[] = [
  {
    id: 'ludicomte',
    title: 'Jeu Ludicomte',
    description: 'Création d\'un jeu de société pour enfants permettant de raconter des histoires, développé en collaboration avec la crèche locale.',
    tags: ['Pédagogie', 'Collaboration', 'Innovation'],
    category: 'education'
  },
  {
    id: 'argfest',
    title: 'ArgFest Partnership',
    description: 'Conception et fabrication des t-shirts officiels pour le festival ArgFest, seul festival musical du Buëch.',
    tags: ['Sérigraphie', 'Festival', 'Culture'],
    category: 'culture'
  },
  {
    id: 'ateliers-scolaires',
    title: 'Ateliers Scolaires',
    description: 'Interventions pédagogiques dans les écoles avec du matériel spécialement développé pour l\'apprentissage du numérique.',
    tags: ['Éducation', 'FabLab', 'Jeunesse'],
    category: 'education'
  },
  {
    id: 'soutien-artistes',
    title: 'Soutien aux Artistes',
    description: 'Accompagnement de 6 artistes locaux pour la reproduction haute qualité de leurs œuvres et diversification de leurs supports.',
    tags: ['Art', 'Impression', 'Local'],
    category: 'art'
  },
  {
    id: 'entrepreneurs',
    title: 'Entrepreneurs Locaux',
    description: 'Soutien à 5 jeunes entrepreneurs avec création de supports de communication et accès aux outils de fabrication.',
    tags: ['Startup', 'Communication', 'Innovation'],
    category: 'business'
  },
  {
    id: 'caisse-savon',
    title: 'Fête de la Caisse à Savon',
    description: 'Collaboration avec les Bielles du Buëch pour un événement rassemblant plusieurs centaines de personnes.',
    tags: ['Événement', 'Communauté', 'Sport'],
    category: 'community'
  }
];

export const HERO_STATS: Stat[] = [
  { number: '25+', label: 'Membres actifs' },
  { number: '10', label: 'Imprimantes 3D' },
  { number: '40€', label: 'Adhésion annuelle' }
];

export const ACHIEVEMENT_STATS: Stat[] = [
  { number: '25+', label: 'Membres actifs' },
  { number: '10+', label: 'Événements soutenus' },
  { number: '5', label: 'Établissements scolaires' },
  { number: '100%', label: 'Satisfaction' }
];

export const CONTACT_INFO = {
  address: {
    name: 'Le Local 05',
    street: '7 rue varanfrain',
    city: 'Hautes-Alpes'
  },
  phone: '07 49 09 72 36',
  email: 'contact@local05.fr',
  hours: {
    weekdays: 'Lun-Ven : 8h-17h',
    members: 'Accès 24h pour membres'
  }
};

export const SOCIAL_LINKS = [
  { name: 'Facebook', icon: 'facebook', url: '#' },
  { name: 'Instagram', icon: 'instagram', url: '#' },
  { name: 'LinkedIn', icon: 'linkedin', url: '#' }
];

export const FOOTER_LINKS = {
  services: [
    { name: 'Coworking', href: '#services' },
    { name: 'FabLab', href: '#services' },
    { name: 'Impression 3D', href: '#services' },
    { name: 'Gravure Laser', href: '#services' },
    { name: 'Sérigraphie', href: '#services' }
  ],
  info: [
    { name: 'Tarifs', href: '#tarifs' },
    { name: 'Réalisations', href: '#realisations' },
    { name: 'Documents', href: '#documents' },
    { name: 'Contact', href: '#contact' },
    { name: 'Devenir membre', href: '#adhesion' }
  ],
  partners: [
    { name: 'MSA', href: '#' },
    { name: 'Région PACA', href: '#' },
    { name: 'Communauté de communes', href: '#' },
    { name: 'ArgFest', href: '#' }
  ]
};