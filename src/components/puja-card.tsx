"use client";

import Image from 'next/image';
import type { Puja } from '@/types';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowRight, CalendarPlus } from 'lucide-react';
import { useState } from 'react';
import { PujaBookingDialog } from './puja-booking-dialog';

interface PujaCardProps {
  puja: Puja;
}

export function PujaCard({ puja }: PujaCardProps) {
  const [isBookingOpen, setIsBookingOpen] = useState(false);

  return (
    <>
    <Card className="overflow-hidden transition-all duration-300 ease-in-out hover:-translate-y-2 hover:shadow-2xl group flex flex-col">
        <CardHeader className="p-0">
            <div className="aspect-video relative overflow-hidden">
                <Image
                    src={puja.imageUrl}
                    alt={puja.name}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500 ease-in-out"
                    data-ai-hint={puja.dataAiHint}
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
            </div>
        </CardHeader>
        <CardContent className="p-4 flex-grow">
            <h3 className="font-bold text-lg font-headline">{puja.name}</h3>
            <p className="text-sm text-muted-foreground mt-1 line-clamp-2">{puja.description}</p>
        </CardContent>
        <CardFooter className="p-4 pt-0 mt-auto flex justify-between items-center">
            <Button variant="link" className="px-0 group/link">
                Learn More <ArrowRight className="w-4 h-4 ml-2 group-hover/link:translate-x-1 transition-transform" />
            </Button>
            <Button size="sm" onClick={() => setIsBookingOpen(true)}>
                <CalendarPlus className="w-4 h-4 mr-2" />
                Book Now
            </Button>
        </CardFooter>
    </Card>
    <PujaBookingDialog puja={puja} isOpen={isBookingOpen} onOpenChange={setIsBookingOpen} />
    </>
  );
}
