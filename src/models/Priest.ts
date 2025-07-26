import mongoose from 'mongoose';
import { Priest } from '@/types';

const ReviewSchema = new mongoose.Schema({
  reviewerName: { type: String, required: true },
  rating: { type: Number, required: true },
  comment: { type: String, required: true },
  date: { type: String, required: true },
});

const ServiceSchema = new mongoose.Schema({
  name: { type: String, required: true },
  price: { type: Number, required: true },
  description: { type: String, required: true },
});

const LocationSchema = new mongoose.Schema({
    city: { type: String, required: true },
    state: { type: String, required: true },
    // distance is a calculated field, so not stored in DB
    lat: { type: Number, required: true },
    lng: { type: Number, required: true },
});

const PriestSchema = new mongoose.Schema<Priest>({
  name: { type: String, required: true },
  avatarUrl: { type: String, required: true },
  images: [{ type: String }],
  specializations: [{ type: String }],
  experience: { type: Number, required: true },
  location: LocationSchema,
  rating: { type: Number, required: true },
  reviewsCount: { type: Number, required: true },
  description: { type: String, required: true },
  services: [ServiceSchema],
  reviews: [ReviewSchema],
  languages: [{ type: String }],
});

export default mongoose.models.Priest || mongoose.model<Priest>('Priest', PriestSchema);
