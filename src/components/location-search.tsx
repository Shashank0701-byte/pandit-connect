"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useJsApiLoader, Autocomplete } from '@react-google-maps/api';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Search, Loader2 } from 'lucide-react';

const libraries: ('places')[] = ['places'];

interface LocationSearchProps {
    onSearch?: () => void;
}

export function LocationSearch({ onSearch }: LocationSearchProps) {
  const router = useRouter();
  const { isLoaded, loadError } = useJsApiLoader({
    googleMapsApiKey: process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY as string,
    libraries,
  });

  const [autocomplete, setAutocomplete] = useState<google.maps.places.Autocomplete | null>(null);
  const [address, setAddress] = useState('');

  const onLoad = (autocompleteInstance: google.maps.places.Autocomplete) => {
    setAutocomplete(autocompleteInstance);
  };

  const onPlaceChanged = () => {
    if (autocomplete !== null) {
      const place = autocomplete.getPlace();
      const lat = place.geometry?.location?.lat();
      const lng = place.geometry?.location?.lng();
      if (lat && lng) {
        setAddress(place.formatted_address || '');
        // Redirect to the priests page with location query params
        router.push(`/priests?lat=${lat}&lng=${lng}&address=${encodeURIComponent(place.formatted_address || '')}`);
        if(onSearch) onSearch();
      } else {
        console.log('No location selected');
      }
    } else {
      console.log('Autocomplete is not loaded yet!');
    }
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (autocomplete) {
        // This is a bit of a trick to trigger the onPlaceChanged event
        // if the user hits enter without selecting from the dropdown.
        // It's not perfect but works for many cases.
        const input = (e.target as HTMLFormElement).querySelector('input');
        if (input) {
            google.maps.event.trigger(autocomplete, 'place_changed');
        }
    }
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
        types={['geocode']}
      >
        <Input
          type="text"
          placeholder="Enter your location"
          className="max-w-lg flex-1"
          aria-label="Location"
          defaultValue={address}
        />
      </Autocomplete>
      <Button type="submit" variant="default">
        <Search className="h-4 w-4 mr-2" />
        Search
      </Button>
    </form>
  );
}
