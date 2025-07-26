export interface Review {
  reviewerName: string;
  rating: number;
  comment: string;
  date: string;
}

export interface Service {
  name: string;
  price: number;
  description: string;
}

export interface PriestLocation {
    city: string;
    state: string;
    distance?: number; // Optional because it's calculated on the fly
    lat: number;
    lng: number;
}


export interface Priest {
  id: string;
  _id?: any; // Mongoose adds this
  name: string;
  avatarUrl: string;
  images: string[];
  specializations: string[];
  experience: number;
  location: PriestLocation;
  rating: number;
  reviewsCount: number;
  description: string;
  services: Service[];
  reviews: Review[];
  languages: string[];
}

export interface PoojaProduct {
    id: string;
    _id?: any; // Mongoose adds this
    name: string;
    imageUrl: string;
    price: number;
    dataAiHint: string;
}

export interface Puja {
    id: string;
    name: string;
    description: string;
    imageUrl: string;
    dataAiHint: string;
}
