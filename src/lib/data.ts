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
      lat: 19.0760,
      lng: 72.8777,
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
    whatsappNumber: '919876543210',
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
      lat: 28.7041,
      lng: 77.1025,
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
    whatsappNumber: '919876543211',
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
      lat: 12.9716,
      lng: 77.5946,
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
    whatsappNumber: '919876543212',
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
      lat: 25.3176,
      lng: 82.9739,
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
    whatsappNumber: '919876543213',
  },
  {
    id: '5',
    name: 'Pandita Lakshmi Devi',
    avatarUrl: 'https://placehold.co/400x400.png',
    images: ['https://placehold.co/800x600.png'],
    specializations: ['Lakshmi Puja', 'Navaratri Puja', 'Female-led Ceremonies'],
    experience: 20,
    location: { city: 'Chennai', state: 'Tamil Nadu', distance: 12.3, lat: 13.0827, lng: 80.2707 },
    rating: 4.9,
    reviewsCount: 150,
    description: 'A respected female pandita specializing in Devi pujas and empowering women through spiritual practices.',
    services: [{ name: 'Varalakshmi Vratam', price: 8000, description: 'A special puja to seek the blessings of Goddess Lakshmi.' }, { name: 'Kanya Puja', price: 6000, description: 'A beautiful ceremony during Navaratri to honor young girls.' }],
    reviews: [{ reviewerName: 'Shanti Krishnan', rating: 5, comment: 'It was a blessing to have Pandita Lakshmi Devi perform our puja. Her presence is so calming.', date: '2023-08-15' }],
    languages: ['Tamil', 'English', 'Sanskrit'],
    whatsappNumber: '919876543214',
  },
  {
    id: '6',
    name: 'Pandit Alok Nath',
    avatarUrl: 'https://placehold.co/400x400.png',
    images: ['https://placehold.co/800x600.png'],
    specializations: ['Durga Puja', 'Kali Puja', 'Shakti Rituals'],
    experience: 18,
    location: { city: 'Kolkata', state: 'West Bengal', distance: 3.5, lat: 22.5726, lng: 88.3639 },
    rating: 4.8,
    reviewsCount: 95,
    description: 'A passionate pandit from Kolkata, deeply versed in the traditions of Shakti worship and Bengali rituals.',
    services: [{ name: 'Durga Puja', price: 25000, description: 'Grand celebration of Durga Puja at your home or community.' }, { name: 'Kali Puja', price: 9000, description: 'A powerful puja performed at night to honor Goddess Kali.' }],
    reviews: [{ reviewerName: 'The Banerjee Family', rating: 5, comment: 'Pandit Alok Nath brings the true spirit of Kolkata to every puja. Highly recommended.', date: '2023-10-24' }],
    languages: ['Bengali', 'Hindi'],
    whatsappNumber: '919876543215',
  },
  {
    id: '7',
    name: 'Acharya Devendra Shastri',
    avatarUrl: 'https://placehold.co/400x400.png',
    images: ['https://placehold.co/800x600.png'],
    specializations: ['Vedic Yagnas', 'Homas', 'Fire Rituals'],
    experience: 35,
    location: { city: 'Pune', state: 'Maharashtra', distance: 7.0, lat: 18.5204, lng: 73.8567 },
    rating: 4.9,
    reviewsCount: 180,
    description: 'An expert in conducting large-scale Vedic yagnas and homas for personal and community welfare.',
    services: [{ name: 'Maha Ganapati Yagna', price: 31000, description: 'A grand fire ritual to seek the blessings of Lord Ganesha for success.' }, { name: 'Rudra Homa', price: 21000, description: 'A powerful fire ritual dedicated to Lord Shiva for protection and healing.' }],
    reviews: [{ reviewerName: 'Mr. & Mrs. Patel', rating: 5, comment: 'The yagna was a powerful experience. Acharya Devendra is a true master of his craft.', date: '2023-06-11' }],
    languages: ['Marathi', 'Hindi', 'Sanskrit'],
    whatsappNumber: '919876543216',
  },
  {
    id: '8',
    name: 'Pandit Krishna Murthy',
    avatarUrl: 'https://placehold.co/400x400.png',
    images: ['https://placehold.co/800x600.png'],
    specializations: ['South Indian Weddings', 'Temple Pujas', 'Upanayanam'],
    experience: 28,
    location: { city: 'Hyderabad', state: 'Telangana', distance: 4.8, lat: 17.3850, lng: 78.4867 },
    rating: 4.8,
    reviewsCount: 130,
    description: 'Specializes in the intricate rituals of South Indian ceremonies, particularly weddings and thread ceremonies (Upanayanam).',
    services: [{ name: 'South Indian Wedding', price: 25000, description: 'Complete wedding rituals as per South Indian traditions.' }, { name: 'Upanayanam Ceremony', price: 12000, description: 'The sacred thread ceremony for boys.' }],
    reviews: [{ reviewerName: 'The Reddy Family', rating: 5, comment: 'Pandit Krishna Murthy was very patient and explained all the rituals of our son\'s Upanayanam.', date: '2023-05-21' }],
    languages: ['Telugu', 'Sanskrit', 'English'],
    whatsappNumber: '919876543217',
  }
];

const poojaProducts: PoojaProduct[] = [
    { id: 'p1', name: 'Ganga Jal (100ml)', imageUrl: 'https://placehold.co/300x300.png', price: 150, dataAiHint: 'holy water bottle' },
    { id: 'p2', name: 'Agarbatti (Sandalwood)', imageUrl: 'https://placehold.co/300x300.png', price: 80, dataAiHint: 'incense sticks package' },
    { id: 'p3', name: 'Brass Diya', imageUrl: 'https://placehold.co/300x300.png', price: 250, dataAiHint: 'brass oil lamp' },
    { id: 'p4', name: 'Pooja Thali Set (Steel)', imageUrl: 'https://placehold.co/300x300.png', price: 750, dataAiHint: 'prayer plate set' },
    { id: 'p5', name: 'Roli Kumkum', imageUrl: 'https://placehold.co/300x300.png', price: 50, dataAiHint: 'red powder bowl' },
    { id: 'p6', name: 'Camphor (Karpooram) Tablets', imageUrl: 'https://placehold.co/300x300.png', price: 100, dataAiHint: 'camphor tablets' },
    { id: 'p7', name: 'Cotton Wicks (Batti)', imageUrl: 'https://placehold.co/300x300.png', price: 40, dataAiHint: 'cotton wicks' },
    { id: 'p8', name: 'Pooja Bell (Ghanti)', imageUrl: 'https://placehold.co/300x300.png', price: 400, dataAiHint: 'brass bell' },
    { id: 'p9', name: 'Sacred Thread (Moli/Kalava)', imageUrl: 'https://placehold.co/300x300.png', price: 30, dataAiHint: 'red yellow thread' },
    { id: 'p10', name: 'Havan Samagri (100g)', imageUrl: 'https://placehold.co/300x300.png', price: 200, dataAiHint: 'incense mixture bowl' },
    { id: 'p11', name: 'Ghee for Diya (500ml)', imageUrl: 'https://placehold.co/300x300.png', price: 350, dataAiHint: 'ghee container' },
    { id: 'p12', name: 'Dry Fruits Prasad (250g)', imageUrl: 'https://placehold.co/300x300.png', price: 450, dataAiHint: 'mixed dry fruits' },
    { id: 'p13', name: 'Small Ganesh Idol', imageUrl: 'https://placehold.co/300x300.png', price: 500, dataAiHint: 'ganesha statue' },
    { id: 'p14', name: 'Rudraksha Mala (54 beads)', imageUrl: 'https://placehold.co/300x300.png', price: 600, dataAiHint: 'prayer beads' },
    { id: 'p15', name: 'Asana Mat for Pooja', imageUrl: 'https://placehold.co/300x300.png', price: 300, dataAiHint: 'prayer mat' },
];


const allPujas: Puja[] = [
    { id: 'puja1', name: 'Griha Pravesh Puja', description: 'Bless your new home with positive energy and prosperity. This puja is performed to ensure peace and harmony in the new residence.', imageUrl: 'https://placehold.co/600x400.png', dataAiHint: 'housewarming ceremony' },
    { id: 'puja2', name: 'Satyanarayan Puja', description: 'A ritual for abundance, well-being, and truth, often performed on full moon days or for special occasions.', imageUrl: 'https://placehold.co/600x400.png', dataAiHint: 'devotional offering' },
    { id: 'puja3', name: 'Ganesh Puja', description: 'Remove obstacles and ensure success in new ventures. This puja is dedicated to Lord Ganesha, the remover of obstacles.', imageUrl: 'https://placehold.co/600x400.png', dataAiHint: 'ganesha idol worship' },
    { id: 'puja4', name: 'Lakshmi Puja', description: 'Invite wealth, fortune, and prosperity into your home and business. Typically performed during Diwali.', imageUrl: 'https://placehold.co/600x400.png', dataAiHint: 'lakshmi goddess worship' },
    { id: 'puja5', name: 'Navagraha Puja', description: 'Appease the nine celestial bodies (planets) to reduce their negative effects and improve their positive energies.', imageUrl: 'https://placehold.co/600x400.png', dataAiHint: 'celestial planets worship' },
    { id: 'puja6', name: 'Vastu Shanti Puja', description: 'Correct any architectural and spiritual faults in a building to bring harmony and balance.', imageUrl: 'https://placehold.co/600x400.png', dataAiHint: 'architectural harmony ritual' },
    { id: 'puja7', name: 'Maha Mrityunjaya Homa', description: 'A powerful fire ritual for healing, rejuvenation, and protection from untimely death.', imageUrl: 'https://placehold.co/600x400.png', dataAiHint: 'fire ritual healing' },
    { id: 'puja8', name: 'Saraswati Puja', description: 'For students and artists seeking blessings for knowledge, wisdom, and success in learning and arts.', imageUrl: 'https://placehold.co/600x400.png', dataAiHint: 'goddess knowledge worship' },
    { id: 'puja9', name: 'Rudra Abhishek', description: 'A sacred bathing ritual of the Shiva Lingam for wish fulfillment and removal of all sins.', imageUrl: 'https://placehold.co/600x400.png', dataAiHint: 'shiva lingam ritual' },
];

// A simple haversine formula function to calculate distance between two lat/lng points
const haversineDistance = (
  lat1: number,
  lon1: number,
  lat2: number,
  lon2: number
) => {
  const R = 6371; // Radius of the Earth in km
  const dLat = (lat2 - lat1) * (Math.PI / 180);
  const dLon = (lon2 - lon1) * (Math.PI / 180);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(lat1 * (Math.PI / 180)) *
      Math.cos(lat2 * (Math.PI / 180)) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c; // Distance in km
};

type GetPriestsOptions = {
    lat?: number;
    lng?: number;
    radius?: number;
    sortBy?: 'rating-asc' | 'rating-desc';
}

// Simulate an async operation, e.g., fetching from a database
export async function getPriests({ lat, lng, radius = 10, sortBy }: GetPriestsOptions = {}): Promise<Priest[]> {
  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 500));
  
  let filteredPriests = priests;

  if (lat && lng) {
    filteredPriests = priests
      .map(p => {
        const distance = haversineDistance(lat, lng, p.location.lat, p.location.lng);
        return { ...p, location: { ...p.location, distance: parseFloat(distance.toFixed(1)) } };
      })
      .filter(p => p.location.distance <= radius)
      .sort((a, b) => a.location.distance - b.location.distance);
  } else {
    filteredPriests = priests.map(p => ({ ...p, location: {...p.location, distance: 0 } }));
  }

  if (sortBy === 'rating-asc') {
    filteredPriests.sort((a, b) => a.rating - b.rating);
  } else if (sortBy === 'rating-desc') {
    filteredPriests.sort((a, b) => b.rating - a.rating);
  }
  
  return filteredPriests;
}


export async function getPriestById(id: string): Promise<Priest | null> {
    await new Promise(resolve => setTimeout(resolve, 300));
    const priest = priests.find((p) => p.id === id);
    return priest ? { ...priest, location: {...priest.location, distance: 0 } } : null;
}

export async function getPoojaProducts(): Promise<PoojaProduct[]> {
    await new Promise(resolve => setTimeout(resolve, 300));
    return poojaProducts;
}

export async function getFeaturedPujas(): Promise<Puja[]> {
    await new Promise(resolve => setTimeout(resolve, 300));
    return allPujas;
}

export async function getAllPujas(): Promise<Puja[]> {
    await new Promise(resolve => setTimeout(resolve, 300));
    return allPujas;
}
