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
  };
  rating: number;
  reviewsCount: number;
  description: string;
  services: Service[];
  reviews: Review[];
  languages: string[];
}
