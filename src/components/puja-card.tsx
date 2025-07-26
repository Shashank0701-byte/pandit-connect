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
    <Card className="overflow-hidden transition-shadow duration-300 hover:shadow-xl group flex flex-col">
        <CardHeader className="p-0">
            <div className="aspect-video relative overflow-hidden">
                <Image
                    src={puja.imageUrl}
                    alt={puja.name}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    data-ai-hint={puja.dataAiHint}
                />
            </div>
        </CardHeader>
        <CardContent className="p-4 flex-grow">
            <h3 className="font-bold text-lg font-headline">{puja.name}</h3>
            <p className="text-sm text-muted-foreground mt-1 line-clamp-2">{puja.description}</p>
        </CardContent>
        <CardFooter className="p-4 pt-0 mt-auto flex justify-between items-center">
            <Button variant="link" className="px-0">
                Learn More <ArrowRight className="w-4 h-4 ml-2" />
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
