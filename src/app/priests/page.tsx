
"use client";

import { useSearchParams } from 'next/navigation';
import { getPriests } from '@/lib/data';
import { PriestCard } from '@/components/priest-card';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Frown } from 'lucide-react';
import { LocationSearch } from '@/components/location-search';
import { Suspense } from 'react';

function PriestsList() {
  const searchParams = useSearchParams();
  const lat = searchParams.get('lat');
  const lng = searchParams.get('lng');
  const address = searchParams.get('address');

  const priests = getPriests(
    lat ? parseFloat(lat) : undefined,
    lng ? parseFloat(lng) : undefined
  );

  return (
    <div className="container mx-auto px-4 py-8 md:py-12">
      <Card className="mb-8">
        <CardHeader>
          <CardTitle className="font-headline">Find a Pandit</CardTitle>
          <CardDescription>
            {address
              ? `Showing results for "${decodeURIComponent(address)}"`
              : 'Search for priests in your area or browse all verified pandits.'}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="max-w-xl">
             <LocationSearch />
          </div>
        </CardContent>
      </Card>

      {priests.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {priests.map((priest) => (
            <PriestCard key={priest.id} priest={priest} />
          ))}
        </div>
      ) : (
        <div className="text-center py-16">
          <Frown className="mx-auto h-16 w-16 text-muted-foreground" />
          <h2 className="mt-4 text-2xl font-bold font-headline">No Pandits Found</h2>
          <p className="mt-2 text-muted-foreground">
            Sorry, we couldn't find any pandits within a 10km radius of your location.
          </p>
          <p className="mt-1 text-sm text-muted-foreground">
            Try searching for a different location or browse our full list.
          </p>
        </div>
      )}
    </div>
  );
}


export default function PriestsPage() {
    return (
        <Suspense fallback={<div>Loading...</div>}>
            <PriestsList />
        </Suspense>
    )
}
