import { Product } from '../../types';

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: 'collier-satellite-perles',
    name: 'Collier Satellite Perles',
    tagline: "L'élégance du détail",
    description: 'Collier chaîne satellite orné de perles délicates en acier inoxydable 316L.',
    longDescription: 'Ce collier chaîne satellite est un classique revisité. Fabriqué en acier inoxydable 316L de haute qualité avec un placage or PVD, il résiste à l\'eau et au temps. Ses perles délicates apportent une touche de sophistication à toutes vos tenues.',
    price: 45,
    category: 'Colliers',
    imageUrl: 'https://images.unsplash.com/photo-1599643478123-242f1969451d?auto=format&fit=crop&q=80&w=800',
    features: ['Acier 316L', 'Placage PVD Or', 'Waterproof', 'Hypoallergénique'],
    gallery: []
  },
  {
    id: 'collier-goutte-retro',
    name: 'Collier Goutte Rétro',
    tagline: 'Le miroir du passé',
    description: 'Pendentif goutte d\'eau miroir rétro en acier 316L.',
    longDescription: 'Inspiré par le design rétro, ce pendentif en forme de goutte d\'eau présente une finition miroir impeccable. Un bijou intemporel de notre collection 2025, conçu pour durer grâce à son acier 316L et son placage or PVD.',
    price: 49,
    category: 'Colliers',
    imageUrl: 'https://images.unsplash.com/photo-1611085583191-a3b13b844297?auto=format&fit=crop&q=80&w=800',
    features: ['Finition Miroir', 'Acier 316L', 'Placage PVD Or'],
    gallery: []
  },
  {
    id: 'boucles-goutte-eau',
    name: 'Boucles Goutte d\'Eau',
    tagline: 'Pureté minimaliste',
    description: 'Puces d\'oreilles goutte d\'eau en acier inoxydable 316L.',
    longDescription: 'Ces puces d\'oreilles en forme de goutte d\'eau sont l\'essence même du minimalisme. Légères et confortables, elles sont fabriquées en acier 316L hypoallergénique avec un placage PVD pour une brillance durable.',
    price: 35,
    category: 'Boucles d\'oreilles',
    imageUrl: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&q=80&w=800',
    features: ['Design Goutte', 'Acier 316L', 'Hypoallergénique'],
    gallery: []
  },
  {
    id: 'bague-r561-argent',
    name: 'Bague R561 Argent',
    tagline: 'Éclat ajustable',
    description: 'Bague ajustable en argent avec cristaux CZ.',
    longDescription: 'La bague R561 allie modernité et éclat. Sa conception ajustable permet de la porter à n\'importe quel doigt, tandis que ses cristaux CZ captent la lumière à chaque mouvement.',
    price: 42,
    category: 'Bagues',
    imageUrl: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&q=80&w=800',
    features: ['Cristaux CZ', 'Ajustable', 'Finition Argent'],
    gallery: []
  },
  {
    id: 'bague-eclat-or',
    name: 'Bague Éclat Or',
    tagline: 'Lumière dorée',
    description: 'Bague ajustable dorée avec cristaux CZ.',
    longDescription: 'Sublimez vos mains avec la bague Éclat Or. Son design ouvert et ajustable s\'adapte parfaitement à vous, offrant une touche de luxe quotidien avec ses cristaux CZ étincelants.',
    price: 42,
    category: 'Bagues',
    imageUrl: 'https://images.unsplash.com/photo-1603912627214-9239d45b84e4?auto=format&fit=crop&q=80&w=800',
    features: ['Cristaux CZ', 'Ajustable', 'Placage Or'],
    gallery: []
  },
  {
    id: 'collier-cz-goutte-or',
    name: 'Collier CZ Goutte Or',
    tagline: 'Goutte de lumière',
    description: 'Collier avec pendentif CZ en forme de goutte, couleur or.',
    longDescription: 'Un pendentif CZ en forme de poire suspendu à une fine chaîne dorée. Simple, élégant et parfait pour le stacking ou à porter seul pour un look raffiné.',
    price: 48,
    category: 'Colliers',
    imageUrl: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&q=80&w=800',
    features: ['Cristal CZ', 'Placage Or', 'Design Intemporel'],
    gallery: []
  },
  {
    id: 'collier-cz-goutte-argent',
    name: 'Collier CZ Goutte Argent',
    tagline: 'Reflet pur',
    description: 'Collier avec pendentif CZ en forme de goutte, couleur argent.',
    longDescription: 'La version argentée de notre collier CZ Goutte. Sa clarté cristalline et sa finition argentée en font un accessoire polyvalent pour toutes les occasions.',
    price: 48,
    category: 'Colliers',
    imageUrl: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&q=80&w=800',
    features: ['Cristal CZ', 'Finition Argent', 'Éclat Durable'],
    gallery: []
  },
  {
    id: 'creoles-er721-bicolores',
    name: 'Créoles ER721 Bicolores',
    tagline: 'Dualité élégante',
    description: 'Boucles d\'oreilles créoles bicolores entrelacées.',
    longDescription: 'Les créoles ER721 jouent sur le contraste entre l\'or et l\'argent. Leur design entrelacé symbolise l\'union et l\'élégance, parfaites pour celles qui aiment mélanger les métaux.',
    price: 39,
    category: 'Boucles d\'oreilles',
    imageUrl: 'https://images.unsplash.com/photo-1630019051933-e740f5c16c15?auto=format&fit=crop&q=80&w=800',
    features: ['Design Bicolore', 'Entrelacé', 'Acier 316L'],
    gallery: []
  }
];
