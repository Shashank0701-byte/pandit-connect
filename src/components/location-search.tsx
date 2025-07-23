"use client";

import { useState } from 'react';
import { useJsApiLoader, Autocomplete } from '@react-google-maps/api';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Search } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';

const libraries: ('places')[] = ['places'];

export function LocationSearch() {
  const [autocomplete, setAutocomplete] = useState<google.maps.places.Autocomplete | null>(null);

  const apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;

  const { isLoaded, loadError } = useJsApiLoader({
    googleMapsApiKey: apiKey || '',
    libraries,
  });

  const onAutocompleteLoad = (ac: google.maps.places.Autocomplete) => {
    setAutocomplete(ac);
  };

  const onPlaceChanged = () => {
    if (autocomplete !== null) {
      const place = autocomplete.getPlace();
      console.log(place);
      // Handle the selected place here
    } else {
      console.log('Autocomplete is not loaded yet!');
    }
  };
  
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // Handle form submission, maybe trigger search based on input value
  };

  if (loadError) {
    return (
        <div className="text-destructive-foreground p-2 rounded-md bg-destructive/80 text-sm">
            Error loading Google Maps. Please check your API key and configuration.
        </div>
    );
  }

  if (!isLoaded) {
    return <Skeleton className="h-10 w-full" />;
  }

  return (
    <form className="flex space-x-2" onSubmit={handleSubmit}>
        <Autocomplete
            onLoad={onAutocompleteLoad}
            onPlaceChanged={onPlaceChanged}
        >
            <Input
                type="text"
                placeholder="Enter your location"
                className="max-w-lg flex-1"
                aria-label="Location"
            />
        </Autocomplete>
        <Button type="submit" variant="default">
            <Search className="h-4 w-4 mr-2" />
            Search
        </Button>
    </form>
  );
}
