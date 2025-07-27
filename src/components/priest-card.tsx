"use client";

import Link from 'next/link';
import Image from 'next/image';
import type { Priest } from '@/types';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { MapPin, MessageSquare, Phone } from 'lucide-react';
import { StarRating } from '@/components/star-rating';

interface PriestCardProps {
  priest: Priest;
}

export function PriestCard({ priest }: PriestCardProps) {

  const handleWhatsAppMessage = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    e.stopPropagation();
    window.open(`https://wa.me/${priest.whatsappNumber}`, '_blank');
  };

  const handleCall = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    e.stopPropagation();
    window.location.href = `tel:${priest.whatsappNumber}`;
  };


  return (
    <Card className="flex flex-col h-full overflow-hidden transition-all duration-300 ease-in-out hover:-translate-y-2 hover:shadow-2xl group">
      <Link href={`/priests/${priest.id}`} className="flex flex-col h-full">
        <CardHeader className="p-0">
            <div className="aspect-square relative overflow-hidden">
                <Image
                    src={priest.avatarUrl}
                    alt={priest.name}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover group-hover:scale-110 transition-transform duration-500 ease-in-out"
                    data-ai-hint="hindu priest"
                />
            </div>
        </CardHeader>
        <CardContent className="p-4 flex-grow">
          <div className="flex justify-between items-start">
            <h3 className="font-bold text-lg font-headline">{priest.name}</h3>
            <StarRating rating={priest.rating} />
          </div>
          <p className="text-sm text-muted-foreground flex items-center gap-1 mt-1">
            <MapPin className="w-4 h-4" />
            {priest.location.city}, {priest.location.state} ({priest.location.distance}km away)
          </p>
          <div className="mt-2 flex flex-wrap gap-1">
            <Badge variant="secondary">{priest.specializations[0]}</Badge>
            {priest.specializations.length > 1 && (
              <Badge variant="outline">+{priest.specializations.length - 1} more</Badge>
            )}
          </div>
        </CardContent>
        <CardFooter className="p-4 pt-0 mt-auto grid grid-cols-2 gap-2">
          <Button variant="outline" size="sm" className="w-full" onClick={handleWhatsAppMessage}>
            <MessageSquare className="w-4 h-4 mr-2" /> Message
          </Button>
          <Button size="sm" className="w-full" onClick={handleCall}>
            <Phone className="w-4 h-4 mr-2" /> Call
          </Button>
        </CardFooter>
      </Link>
    </Card>
  );
}
