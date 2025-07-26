"use client";

import { useState } from 'react';
import { useJsApiLoader, Autocomplete } from '@react-google-maps/api';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Search, Loader2 } from 'lucide-react';

const libraries: ('places')[] = ['places'];

export function LocationSearch() {
  const { isLoaded, loadError } = useJsApiLoader({
    googleMapsApiKey: process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY as string,
    libraries,
  });

  const [autocomplete, setAutocomplete] = useState<google.maps.places.Autocomplete | null>(null);

  const onLoad = (autocompleteInstance: google.maps.places.Autocomplete) => {
    setAutocomplete(autocompleteInstance);
  };

  const onPlaceChanged = () => {
    if (autocomplete !== null) {
      const place = autocomplete.getPlace();
      console.log('Place selected:', place.formatted_address);
      // Here you would typically handle the selected location
      // e.g., set state, redirect, or fetch data.
    } else {
      console.log('Autocomplete is not loaded yet!');
    }
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    console.log('Searching...');
  };
  
  if (loadError) {
    return <div>Error loading maps. Please check your API key and configuration.</div>;
  }

  if (!isLoaded) {
    return (
        <div className="flex items-center space-x-2">
            <Loader2 className="h-5 w-5 animate-spin" /> 
            <span>Loading Maps...</span>
        </div>
    );
  }

  return (
    <form className="flex space-x-2" onSubmit={handleSubmit}>
      <Autocomplete
        onLoad={onLoad}
        onPlaceChanged={onPlaceChanged}
        className="w-full"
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
