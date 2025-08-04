import { TestimonialType, EventType, PartnerType, ValueType, BenefitType } from '../types';

export const testimonials: TestimonialType[] = [
  {
    id: 1,
    name: 'Sophie Kouamé',
    role: 'Membre depuis 2023',
    content: 'Le Centre Communautaire Horizon a transformé ma vie sociale. J\'ai rencontré des personnes formidables et participé à des événements enrichissants qui ont renforcé mon sentiment d\'appartenance à la communauté.',
    image: 'https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?auto=compress&cs=tinysrgb&w=600',
  },
  {
    id: 2,
    name: 'Marc Diallo',
    role: 'Partenaire Commercial',
    content: 'En tant que restaurateur, notre partenariat avec CCH a été bénéfique pour notre visibilité. Les membres sont fidèles et nous avons pu développer une clientèle régulière grâce à cette collaboration.',
    image: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=600',
  },
  {
    id: 3,
    name: 'Aminata Koné',
    role: 'Membre Fondateur',
    content: 'J\'ai vu le Centre Communautaire Horizon grandir depuis ses débuts. La solidarité et l\'entraide qui règnent ici sont exceptionnelles et reflètent parfaitement nos valeurs fondatrices.',
    image: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=600',
  },
];

export const upcomingEvents: EventType[] = [
  {
    id: 1,
    title: 'Atelier de développement personnel',
    date: '15 juin 2025',
    time: '14h00 - 17h00',
    location: 'Salle Principale CCH',
    description: 'Un atelier interactif pour développer vos compétences personnelles et professionnelles. Animé par Dr. Konan, expert en développement personnel.',
    image: 'https://images.pexels.com/photos/3184360/pexels-photo-3184360.jpeg?auto=compress&cs=tinysrgb&w=600',
  },
  {
    id: 2,
    title: 'Soirée d\'intégration des nouveaux membres',
    date: '28 juin 2025',
    time: '19h00 - 22h00',
    location: 'Restaurant Le Palmier',
    description: 'Une soirée conviviale pour accueillir les nouveaux membres et favoriser les échanges dans une ambiance détendue.',
    image: 'https://images.pexels.com/photos/2608517/pexels-photo-2608517.jpeg?auto=compress&cs=tinysrgb&w=600',
  },
  {
    id: 3,
    title: 'Formation informatique pour tous',
    date: '10 juillet 2025',
    time: '10h00 - 12h00',
    location: 'Salle Numérique CCH',
    description: 'Initiation aux outils informatiques essentiels pour tous les niveaux. Places limitées, inscription obligatoire.',
    image: 'https://images.pexels.com/photos/3182781/pexels-photo-3182781.jpeg?auto=compress&cs=tinysrgb&w=600',
  },
];

export const partners: PartnerType[] = [
  {
    id: 1,
    name: 'Restaurant La Saveur',
    logo: 'https://images.pexels.com/photos/262978/pexels-photo-262978.jpeg?auto=compress&cs=tinysrgb&w=600',
    description: 'Offre 15% de réduction aux membres du CCH',
  },
  {
    id: 2,
    name: 'Librairie Avenir',
    logo: 'https://images.pexels.com/photos/3747468/pexels-photo-3747468.jpeg?auto=compress&cs=tinysrgb&w=600',
    description: 'Accès privilégié aux événements littéraires',
  },
  {
    id: 3,
    name: 'Centre Sportif Énergie',
    logo: 'https://images.pexels.com/photos/703012/pexels-photo-703012.jpeg?auto=compress&cs=tinysrgb&w=600',
    description: 'Tarif préférentiel sur les abonnements annuels',
  },
];

export const values: ValueType[] = [
  {
    id: 1,
    title: 'Solidarité',
    description: 'Nous croyons en l\'entraide et le soutien mutuel pour construire une communauté forte.',
    icon: 'heart-handshake',
  },
  {
    id: 2,
    title: 'Accessibilité',
    description: 'Nos activités et services sont conçus pour être accessibles à tous, sans discrimination.',
    icon: 'accessibility',
  },
  {
    id: 3,
    title: 'Dynamisme',
    description: 'Nous encourageons l\'initiative et l\'innovation pour une communauté en constante évolution.',
    icon: 'zap',
  },
  {
    id: 4,
    title: 'Respect',
    description: 'Le respect mutuel est au cœur de toutes nos interactions et activités communautaires.',
    icon: 'handshake',
  },
];

export const benefits: BenefitType[] = [
  {
    id: 1,
    title: 'Carte de Membre',
    description: 'Accès à une carte de membre personnalisée offrant des avantages exclusifs.',
    icon: 'credit-card',
  },
  {
    id: 2,
    title: 'Réductions Partenaires',
    description: 'Bénéficiez de réductions spéciales chez nos partenaires commerciaux.',
    icon: 'percent',
  },
  {
    id: 3,
    title: 'Événements Exclusifs',
    description: 'Participez à des événements réservés aux membres de notre communauté.',
    icon: 'calendar',
  },
  {
    id: 4,
    title: 'Réseau Professionnel',
    description: 'Développez votre réseau et rencontrez des professionnels de divers secteurs.',
    icon: 'network',
  },
];