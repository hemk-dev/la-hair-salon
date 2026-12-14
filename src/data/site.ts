export const site = {
  name: 'LA Hair Salon',
  legalName: 'LA Hair Salon by Lucy Alvarenga',
  url: import.meta.env.PUBLIC_SITE_URL || 'https://la-hair-salon.example',
  phoneDisplay: '773-498-2084',
  phoneE164: '+17734982084',
  bookingDisplay: '708-979-4922',
  bookingE164: '+17089794922',
  whatsapp: 'https://wa.me/17089794922',
  email: 'lahairsalon5518@gmail.com',
  street: '5518 s Archer ave',
  city: 'Chicago',
  region: 'IL',
  postal: '60632',
  country: 'US',
  addressLine: '5518 s Archer ave, Chicago, IL, United States, 60632',
  facebook: 'https://www.facebook.com/LuzAlvarengaaa/',
  instagram: 'https://www.instagram.com/alvernagahairsalon/',
  tiktok: 'https://www.tiktok.com/@alvarengahairsalon1',
  bio: 'Mi trabajo es personalizar un look en cada una de sus cabelleras, dándote opciones y recomendacione',
};

export const services = [
  {
    slug: 'corte',
    name: 'Corte',
    english: 'Haircut',
    line: 'A cut named on the salon’s services board.',
    image: 'ash',
    alt: 'Ash-blonde hair, seen from behind, with the LA Hair Salon sign on the wood wall.',
  },
  {
    slug: 'plancha',
    name: 'Plancha',
    english: 'Straightening',
    line: 'Plancha is listed with the other services on the salon board.',
    image: 'winter',
    alt: 'Long hair with blonde and dark ribbons, styled in loose waves.',
  },
  {
    slug: 'tinte',
    name: 'Tinte',
    english: 'Colour',
    line: 'Colour work the salon photographs, including vivid pieces and full colour.',
    image: 'magenta',
    alt: 'Long magenta waves in a salon chair, with the LA sign on the wood wall.',
  },
  {
    slug: 'hidratacion',
    name: 'Hidratación',
    english: 'Hydration',
    line: 'Hidratación is named on the services board. Ask the salon what the visit includes.',
    image: 'blonde',
    alt: 'Platinum blonde hair in loose curls, photographed in front of the circular salon sign.',
  },
  {
    slug: 'makeup',
    name: 'Makeup',
    english: 'Makeup',
    line: 'Makeup is on the same board as the hair services.',
    image: 'face',
    alt: 'A client facing the camera, with long blonde waves and the salon interior behind her.',
  },
  {
    slug: 'balayage',
    name: 'Balayage',
    english: 'Balayage',
    line: 'A salon graphic calls balayage “NO BLEACH” and “Técnica moderna de balayage”.',
    image: 'profile',
    alt: 'A client in profile, with ash-blonde and dark ribbons through long waves.',
  },
];

export const reviews = [
  {
    name: 'Norma Spain',
    quote: 'Lucy always accommodates me in her schedule which is great! I love how she carefully dyes my hair & styles it!',
  },
  {
    name: 'Ja Spinal',
    quote: 'Excelente colorista!! La recomiendo ampliamente.',
  },
  {
    name: 'Elena Rodriguez',
    quote: 'She’s the best hair stylist!!',
  },
  {
    name: 'Erika Y Victor Campa',
    quote: 'I love her work she a good hair Style I recommend her 100%',
  },
  {
    name: 'Lupe Jimenez',
    quote: 'Excelente trabajo y en especial la trasparencia de si servicio Dios bendiga tu trabajo',
  },
];

export const work = [
  { image: 'hero', alt: 'A client in the salon, with long blonde waves and the lit LA Hair Salon sign.' },
  { image: 'magenta', alt: 'Magenta hair styled in waves, photographed from behind in the salon.' },
  { image: 'copper', alt: 'Long copper curls, seen from behind, in the salon chair.' },
  { image: 'teal', alt: 'Dark hair with teal face-framing pieces, in front of the salon wood wall.' },
  { image: 'violet', alt: 'Waved hair with silver and violet pieces, captioned by the salon as shine and colour.' },
  { image: 'winter', alt: 'Long hair with dark roots and blonde lengths, falling in waves.' },
  { image: 'child', alt: 'A child with purple face-framing pieces and loose waves.' },
  { image: 'pair', alt: 'Two people with long waved hair, photographed together in the salon.' },
  { image: 'blonde', alt: 'Platinum waves falling over a dark top, in front of the circular salon sign.' },
  { image: 'ash', alt: 'Long ash and blonde waves, with the salon sign behind.' },
  { image: 'violet-back', alt: 'The back of waved hair with purple pieces.' },
  { image: 'face', alt: 'A client looking at the camera, with blonde waves and a stylist’s hand at the hair.' },
];
