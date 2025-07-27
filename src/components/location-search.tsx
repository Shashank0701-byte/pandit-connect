"use client";

import { useState, useRef, useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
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
  const searchParams = useSearchParams();
  const { isLoaded, loadError } = useJsApiLoader({
    googleMapsApiKey: "AIzaSyB-YD4r6P15Zbntz1xMra0DCs1tMUNCF4s",
    libraries,
  });

  const [autocomplete, setAutocomplete] = useState<google.maps.places.Autocomplete | null>(null);
  const [address, setAddress] = useState(decodeURIComponent(searchParams.get('address') || ''));
  const inputRef = useRef<HTMLInputElement>(null);

  const onLoad = (autocompleteInstance: google.maps.places.Autocomplete) => {
    setAutocomplete(autocompleteInstance);
  };

  const onPlaceChanged = () => {
    if (autocomplete !== null) {
      const place = autocomplete.getPlace();
      const lat = place.geometry?.location?.lat();
      const lng = place.geometry?.location?.lng();
      const formattedAddress = place.formatted_address || (inputRef.current?.value ?? '');

      if (lat && lng && formattedAddress) {
        setAddress(formattedAddress);
        router.push(`/priests?lat=${lat}&lng=${lng}&address=${encodeURIComponent(formattedAddress)}`);
        if (onSearch) onSearch();
      } else {
        // Handle case where user types and hits enter without selecting
        // We can try to geocode the address string
        if (formattedAddress) {
            const geocoder = new window.google.maps.Geocoder();
            geocoder.geocode({ address: formattedAddress }, (results, status) => {
                if (status === 'OK' && results && results[0]) {
                    const geoLat = results[0].geometry.location.lat();
                    const geoLng = results[0].geometry.location.lng();
                    const geoAddress = results[0].formatted_address;
                    setAddress(geoAddress);
                    router.push(`/priests?lat=${geoLat}&lng=${geoLng}&address=${encodeURIComponent(geoAddress)}`);
                    if (onSearch) onSearch();
                } else {
                     console.log('Geocode was not successful for the following reason: ' + status);
                }
            });
        }
      }
    } else {
      console.log('Autocomplete is not loaded yet!');
    }
  };
  
  useEffect(() => {
    const currentAddress = decodeURIComponent(searchParams.get('address') || '');
    if (currentAddress) {
      setAddress(currentAddress);
    }
  }, [searchParams]);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (autocomplete) {
        // This triggers the place_changed event if a suggestion is selected,
        // otherwise it will proceed with the text in the input.
        const place = autocomplete.getPlace();
        if (place && place.geometry) {
            onPlaceChanged();
        } else if (inputRef.current?.value) {
            const geocoder = new window.google.maps.Geocoder();
            geocoder.geocode({ address: inputRef.current.value }, (results, status) => {
                if (status === 'OK' && results && results[0]) {
                    const geoLat = results[0].geometry.location.lat();
                    const geoLng = results[0].geometry.location.lng();
                    const geoAddress = results[0].formatted_address;
                    setAddress(geoAddress);
                    router.push(`/priests?lat=${geoLat}&lng=${geoLng}&address=${encodeURIComponent(geoAddress)}`);
                    if (onSearch) onSearch();
                } else {
                    console.log('Geocode was not successful for the following reason: ' + status);
                }
            });
        }
    }
  };
  
  if (loadError) {
    return <div>Error loading maps. Please check your API key and configuration.</div>;
  }

  if (!isLoaded) {
    return (
        <div className="flex items-center space-x-2">
            <div className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm items-center">
              <Loader2 className="h-5 w-5 animate-spin mr-2" /> 
              <span>Loading Maps...</span>
            </div>
        </div>
    );
  }

  return (
    <form className="flex space-x-2" onSubmit={handleSubmit}>
      <Autocomplete
        onLoad={onLoad}
        onPlaceChanged={onPlaceChanged}
        className="w-full"
        types={['(cities)']}
        fields={['formatted_address', 'geometry']}
      >
        <Input
          ref={inputRef}
          type="text"
          placeholder="Enter your location"
          className="max-w-lg flex-1"
          aria-label="Location"
          value={address}
          onChange={(e) => setAddress(e.target.value)}
        />
      </Autocomplete>
      <Button type="submit" variant="default">
        <Search className="h-4 w-4 md:mr-2" />
        <span className="hidden md:inline">Search</span>
      </Button>
    </form>
  );
}
