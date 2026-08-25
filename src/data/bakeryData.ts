import { MenuItem, BakeryContactInfo } from '../types';

export const BAKERY_INFO: BakeryContactInfo = {
  name: 'Boulangerie Pierre Alix',
  address: '222 Muswell Hill Broadway, Muswell Hill, London N10 3SH, United Kingdom',
  street: '222 Muswell Hill Broadway',
  area: 'Muswell Hill',
  cityPostal: 'London N10 3SH',
  country: 'United Kingdom',
  phone: '+44 20 8374 3795',
  phoneRaw: '+442083743795',
  email: 'bonjour@boulangeriepierrealix.co.uk',
  instagram: 'https://www.instagram.com/boulangerie_pierrealix/?hl=en',
  facebook: 'https://www.facebook.com/BoulangeriePierreAlix',
  youtube: 'https://www.youtube.com/channel/UChTk2EUcfc0AkUJalzreZ1A',
  googleMapsUrl: 'https://maps.google.com/?q=Boulangerie+Pierre+Alix+222+Muswell+Hill+Broadway+London+N10+3SH',
  embedMapUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2478.4357285642953!2d-0.1458897!3d51.5898083!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x48761a299d63eb07%3A0x7d6a45e9a4f6dc4a!2s222%20Muswell%20Hill%20Broadway%2C%20London%20N10%203SH%2C%20UK!5e0!3m2!1sen!2suk!4v1700000000000!5m2!1sen!2suk',
};

export const OPENING_HOURS = [
  { days: 'Monday – Saturday', hours: '8:00 AM – 6:00 PM' },
  { days: 'Sunday', hours: '8:00 AM – 5:00 PM' },
];

export const VIENNOISERIES: MenuItem[] = [
  {
    id: 'croissant',
    name: 'Croissant',
    frenchName: 'Croissant au Beurre',
    category: 'viennoiseries',
    description: 'Buttery, flaky, and baked fresh every morning with Label Rouge flour.',
    image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=1000&q=85',
    alt: 'Golden flaky French artisan croissant on baking table',
    tags: ['Label Rouge Flour', 'Normandy Butter', 'Fresh Daily'],
    allergens: ['Gluten', 'Milk', 'Eggs'],
  },
  {
    id: 'pain-au-chocolat',
    name: 'Pain au Chocolat',
    frenchName: 'Chocolatine Classique',
    category: 'viennoiseries',
    description: 'Crisp butter pastry wrapped around two bars of rich dark chocolate.',
    image: 'https://images.unsplash.com/photo-1608198093002-ad4e005484ec?auto=format&fit=crop&w=1000&q=85',
    alt: 'Freshly baked pain au chocolat with golden layers and dark French chocolate',
    tags: ['Valrhona Dark Chocolate', 'Laminated Pastry'],
    allergens: ['Gluten', 'Milk', 'Eggs', 'Soy'],
  },
  {
    id: 'kouign-amann',
    name: 'Kouign Amann',
    frenchName: 'Kouign-Amann Breton',
    category: 'viennoiseries',
    description: 'Caramelised layers of butter and sugar, golden and melt-in-the-mouth.',
    image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=1000&q=85',
    alt: 'Traditional Breton Kouign Amann with glistening caramelized sugar crust',
    tags: ['Breton Specialty', 'Caramelized Sugar', 'Salted Butter'],
    allergens: ['Gluten', 'Milk'],
  },
];

export const BREADS: MenuItem[] = [
  {
    id: 'classic-sourdough',
    name: 'Classic Sourdough',
    frenchName: 'Pain de Campagne au Levain',
    category: 'bread',
    description: 'Slow-fermented with natural levain for a crisp crust and chewy crumb.',
    image: 'https://images.unsplash.com/photo-1589367920969-ab8e050bbb04?auto=format&fit=crop&w=1000&q=85',
    alt: 'Rustic scored artisan sourdough loaf with deep caramel crust',
    tags: ['36h Slow Ferment', 'Wild Levain', 'Organic Wheat'],
    allergens: ['Gluten'],
  },
  {
    id: 'baguette',
    name: 'Baguette',
    frenchName: 'Baguette Tradition Française',
    category: 'bread',
    description: 'Traditional French baguette, crisp golden crust, soft airy crumb.',
    image: 'https://images.unsplash.com/photo-1534620808146-d33bb39128b2?auto=format&fit=crop&w=1000&q=85',
    alt: 'Traditional French baguettes with crisp golden score marks in rustic bakery',
    tags: ['Label Rouge T65', 'Stone-baked', 'Airy Alvéoles'],
    allergens: ['Gluten'],
  },
  {
    id: 'campagne-with-seeds',
    name: 'Campagne with Seeds',
    frenchName: 'Pain aux Graines Torréfiées',
    category: 'bread',
    description: 'Rustic sourdough with poppy, sesame, linseed and sunflower seeds.',
    image: 'https://images.unsplash.com/photo-1568254183919-78a4f43a2877?auto=format&fit=crop&w=1000&q=85',
    alt: 'Artisan seeded sourdough loaf encrusted with toasted sunflower, sesame, and poppy seeds',
    tags: ['4-Seed Blend', 'Stone Ground Rye', 'High Fiber'],
    allergens: ['Gluten', 'Sesame'],
  },
];

export const PHILOSOPHY_PILLARS = [
  {
    title: 'Label Rouge French Flour',
    subtitle: 'Flavour & Heritage',
    description: 'We exclusively source stone-ground, certified Label Rouge flour directly from heritage mills in France, free from additives and improvers.',
  },
  {
    title: 'Slow Natural Fermentation',
    subtitle: '24 to 48 Hours',
    description: 'Every sourdough loaf and viennoiserie undergoes patient, low-temperature fermentation to develop complex aromas, golden blisters, and superior digestibility.',
  },
  {
    title: 'Artisan Handcraft',
    subtitle: 'Baked Fresh Daily in Muswell Hill',
    description: 'Crafted before dawn with French Normandy PDO butter, pure natural levain, and meticulous hand-laminating techniques.',
  },
];
