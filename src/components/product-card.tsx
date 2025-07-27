"use client";

import Image from 'next/image';
import type { PoojaProduct } from '@/types';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { IndianRupee, ShoppingCart } from 'lucide-react';

interface ProductCardProps {
  product: PoojaProduct;
}

export function ProductCard({ product }: ProductCardProps) {
  return (
    <Card className="overflow-hidden transition-all duration-300 ease-in-out hover:-translate-y-2 hover:shadow-2xl flex flex-col group">
      <div className="aspect-square relative bg-secondary overflow-hidden">
        <Image
          src={product.imageUrl}
          alt={product.name}
          fill
          className="object-contain p-4 group-hover:scale-110 transition-transform duration-500 ease-in-out"
          data-ai-hint={product.dataAiHint}
          sizes="(max-width: 768px) 50vw, (max-width: 1200px) 25vw, 20vw"
        />
      </div>
      <CardContent className="p-3 flex-grow">
        <h3 className="font-semibold text-sm truncate">{product.name}</h3>
        <p className="font-bold text-md text-primary flex items-center mt-1">
            <IndianRupee className="w-4 h-4" />{product.price.toLocaleString('en-IN')}
        </p>
      </CardContent>
      <CardFooter className="p-2 pt-0">
        <Button size="sm" className="w-full">
            <ShoppingCart className="w-4 h-4 mr-2" /> Add to Cart
        </Button>
      </CardFooter>
    </Card>
  );
}
