"use client";

import Image from 'next/image';
import type { Puja } from '@/types';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

interface PujaCardProps {
  puja: Puja;
}

export function PujaCard({ puja }: PujaCardProps) {
  return (
    <Card className="overflow-hidden transition-shadow duration-300 hover:shadow-xl">
        <CardHeader className="p-0">
            <div className="aspect-video relative">
                <Image
                    src={puja.imageUrl}
                    alt={puja.name}
                    fill
                    className="object-cover"
                    data-ai-hint={puja.dataAiHint}
                />
            </div>
        </CardHeader>
        <CardContent className="p-4">
            <h3 className="font-bold text-lg font-headline">{puja.name}</h3>
            <p className="text-sm text-muted-foreground mt-1">{puja.description}</p>
        </CardContent>
        <CardFooter className="p-4 pt-0">
            <Button variant="link" className="px-0">
                Learn More <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
        </CardFooter>
    </Card>
  );
}
