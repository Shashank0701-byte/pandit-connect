"use client";

import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { LocationSearch } from './location-search';
import { MapPin } from 'lucide-react';

interface FindPanditDialogProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
}

export function FindPanditDialog({ isOpen, onOpenChange }: FindPanditDialogProps) {
  
  const handleSearch = () => {
    // The LocationSearch component handles the redirect, so we just need to close the dialog
    onOpenChange(false);
  }

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <div className="flex items-center justify-center flex-col text-center">
              <MapPin className="w-12 h-12 text-primary mb-2" />
              <DialogTitle className="font-headline text-2xl">Find a Pandit Near You</DialogTitle>
          </div>
          <DialogDescription className="text-center pt-2">
            Enter your location to see a list of pandits in your area.
          </DialogDescription>
        </DialogHeader>
        <div className="py-4">
           <LocationSearch onSearch={handleSearch} />
        </div>
      </DialogContent>
    </Dialog>
  );
}
