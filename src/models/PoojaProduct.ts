import mongoose from 'mongoose';
import { PoojaProduct } from '@/types';

const PoojaProductSchema = new mongoose.Schema<PoojaProduct>({
    name: { type: String, required: true },
    imageUrl: { type: String, required: true },
    price: { type: Number, required: true },
    dataAiHint: { type: String, required: true },
});

export default mongoose.models.PoojaProduct || mongoose.model<PoojaProduct>('PoojaProduct', PoojaProductSchema);
