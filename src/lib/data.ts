import type { Priest, PoojaProduct, Puja } from '@/types';

const priests: Priest[] = [
  {
    id: '1',
    name: 'Pandit Ramesh Sharma',
    avatarUrl: 'https://placehold.co/400x400.png',
    images: [
      'https://placehold.co/800x600.png',
      'https://placehold.co/800x600.png',
    ],
    specializations: ['Wedding Ceremonies', 'Griha Pravesh', 'Vastu Shastra'],
    experience: 25,
    location: {
      city: 'Mumbai',
      state: 'Maharashtra',
      distance: 5.2,
    },
    rating: 4.8,
    reviewsCount: 124,
    description: 'A highly experienced and respected pandit based in Mumbai, specializing in traditional Vedic rituals. Known for his calm demeanor and detailed explanations of ceremonies.',
    services: [
      { name: 'Wedding Ceremony (Full)', price: 21000, description: 'Complete wedding rituals as per Vedic traditions.' },
      { name: 'Griha Pravesh Puja', price: 7500, description: 'House warming ceremony to bring positive energy.' },
      { name: 'Vastu Consultation', price: 5100, description: 'Consultation for home or office alignment with Vastu principles.' },
    ],
    reviews: [
      { reviewerName: 'Anjali & Rohan', rating: 5, comment: 'Pandit Sharma was exceptional. He made our wedding ceremony so memorable.', date: '2023-10-15' },
      { reviewerName: 'The Mehta Family', rating: 5, comment: 'Very knowledgeable and patient. The Griha Pravesh puja was done beautifully.', date: '2023-09-02' },
    ],
    languages: ['Hindi', 'Marathi', 'Sanskrit'],
  },
  {
    id: '2',
    name: 'Acharya Suresh Trivedi',
    avatarUrl: 'https://placehold.co/400x400.png',
    images: [
        'https://placehold.co/800x600.png',
    ],
    specializations: ['Astrology', 'Horoscope Matching', 'Pujas for Graha Shanti'],
    experience: 30,
    location: {
      city: 'Delhi',
      state: 'NCR',
      distance: 8.5,
    },
    rating: 4.9,
    reviewsCount: 210,
    description: 'A renowned astrologer and pandit from Delhi with deep knowledge of Vedic astrology. Provides accurate readings and effective remedies.',
    services: [
      { name: 'Horoscope Matching', price: 3100, description: 'Detailed compatibility analysis for marriage.' },
      { name: 'Navagraha Puja', price: 11000, description: 'Puja to pacify the nine planets and remove obstacles.' },
      { name: 'Personal Astrology Reading', price: 5100, description: 'One-hour in-depth consultation about your birth chart.' },
    ],
    reviews: [
      { reviewerName: 'Priya S.', rating: 5, comment: 'His predictions are very accurate. The remedies he suggested have been very helpful.', date: '2023-11-01' },
      { reviewerName: 'Amit Kumar', rating: 5, comment: 'The best astrologer I have consulted. Very genuine and provides great guidance.', date: '2023-08-20' },
    ],
    languages: ['Hindi', 'English', 'Sanskrit'],
  },
  {
    id: '3',
    name: 'Pandit Arjun Joshi',
    avatarUrl: 'https://placehold.co/400x400.png',
    images: [
        'https://placehold.co/800x600.png',
    ],
    specializations: ['Satyanarayan Puja', 'Online Pujas', 'Naamkaran'],
    experience: 15,
    location: {
      city: 'Bengaluru',
      state: 'Karnataka',
      distance: 2.1,
    },
    rating: 4.7,
    reviewsCount: 88,
    description: 'A modern, tech-savvy pandit from Bengaluru, offering both in-person and online puja services. Fluent in English and able to connect with the younger generation.',
    services: [
      { name: 'Online Satyanarayan Puja', price: 4100, description: 'Participate in the puja from anywhere in the world.' },
      { name: 'Naamkaran (Naming Ceremony)', price: 5100, description: 'Traditional naming ceremony for your newborn.' },
      { name: 'Corporate Office Puja', price: 15000, description: 'Puja for new office openings or festivals.' },
    ],
    reviews: [
      { reviewerName: 'Deepika Rao', rating: 5, comment: 'We did an online puja with him and it felt just as divine as an in-person one. Highly recommend.', date: '2023-12-01' },
      { reviewerName: 'Startup Co.', rating: 4.5, comment: 'Pandit Joshi was very professional for our office opening puja.', date: '2023-07-10' },
    ],
    languages: ['English', 'Kannada', 'Hindi'],
  },
  {
    id: '4',
    name: 'Shastri Hariprasad',
    avatarUrl: 'https://placehold.co/400x400.png',
    images: [
        'https://placehold.co/800x600.png',
    ],
    specializations: ['Funerals & Last Rites', 'Shradh Ceremonies', 'Pind Daan'],
    experience: 40,
    location: {
      city: 'Varanasi',
      state: 'Uttar Pradesh',
      distance: 9.8,
    },
    rating: 5.0,
    reviewsCount: 350,
    description: 'An expert in antyesti (last rites) and shradh ceremonies, based in the holy city of Varanasi. Provides compassionate and authentic services during difficult times.',
    services: [
      { name: 'Complete Last Rites', price: 15000, description: 'Conducting all rituals for funerals as per tradition.' },
      { name: 'Annual Shradh Ceremony', price: 5100, description: 'Yearly ceremony to honor ancestors.' },
      { name: 'Pind Daan at Varanasi', price: 11000, description: 'A special ritual for the salvation of ancestors.' },
    ],
    reviews: [
      { reviewerName: 'The Gupta Family', rating: 5, comment: 'Shastri ji handled everything with so much care and respect. We are very grateful.', date: '2023-10-05' },
    ],
    languages: ['Hindi', 'Sanskrit'],
  },
];

const poojaProducts: PoojaProduct[] = [
    { id: 'p1', name: 'Ganga Jal (100ml)', imageUrl: 'https://placehold.co/300x300.png', price: 150, dataAiHint: 'holy water bottle' },
    { id: 'p2', name: 'Agarbatti (Sandalwood)', imageUrl: 'https://placehold.co/300x300.png', price: 80, dataAiHint: 'incense sticks package' },
    { id: 'p3', name: 'Brass Diya', imageUrl: 'https://placehold.co/300x300.png', price: 250, dataAiHint: 'brass oil lamp' },
    { id: 'p4', name: 'Pooja Thali Set', imageUrl: 'https://placehold.co/300x300.png', price: 750, dataAiHint: 'prayer plate set' },
    { id: 'p5', name: 'Roli Kumkum', imageUrl: 'https://placehold.co/300x300.png', price: 50, dataAiHint: 'red powder bowl' },
];

const featuredPujas: Puja[] = [
    { id: 'puja1', name: 'Griha Pravesh Puja', description: 'Bless your new home with positive energy and prosperity.', imageUrl: 'https://placehold.co/600x400.png', dataAiHint: 'housewarming ceremony' },
    { id: 'puja2', name: 'Satyanarayan Puja', description: 'A ritual for abundance, well-being, and truth.', imageUrl: 'https://placehold.co/600x400.png', dataAiHint: 'devotional offering' },
    { id: 'puja3', name: 'Ganesh Puja', description: 'Remove obstacles and ensure success in new ventures.', imageUrl: 'https://placehold.co/600x400.png', dataAiHint: 'ganesha idol worship' },
];

export function getPriests() {
  return priests;
}

export function getPriestById(id: string) {
  return priests.find((priest) => priest.id === id);
}

export function getPoojaProducts() {
    return poojaProducts;
}

export function getFeaturedPujas() {
    return featuredPujas;
}
