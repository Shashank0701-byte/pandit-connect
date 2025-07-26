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

export interface Priest {
  id: string;
  name: string;
  avatarUrl: string;
  images: string[];
  specializations: string[];
  experience: number;
  location: {
    city: string;
    state: string;
    distance: number;
    lat: number;
    lng: number;
  };
  rating: number;
  reviewsCount: number;
  description: string;
  services: Service[];
  reviews: Review[];
  languages: string[];
}

export interface PoojaProduct {
    id: string;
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
