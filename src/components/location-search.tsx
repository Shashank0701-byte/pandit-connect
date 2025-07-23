"use client";

import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Search } from 'lucide-react';

export function LocationSearch() {
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // Handle form submission, maybe trigger search based on input value
    console.log('Searching...');
  };

  return (
    <form className="flex space-x-2" onSubmit={handleSubmit}>
        <Input
            type="text"
            placeholder="Enter your location"
            className="max-w-lg flex-1"
            aria-label="Location"
        />
        <Button type="submit" variant="default">
            <Search className="h-4 w-4 mr-2" />
            Search
        </Button>
    </form>
  );
}
