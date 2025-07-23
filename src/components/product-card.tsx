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
    <Card className="overflow-hidden transition-transform duration-300 ease-in-out hover:-translate-y-1 hover:shadow-lg flex flex-col">
      <div className="aspect-square relative bg-secondary">
        <Image
          src={product.imageUrl}
          alt={product.name}
          fill
          className="object-contain p-4"
          data-ai-hint={product.dataAiHint}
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
