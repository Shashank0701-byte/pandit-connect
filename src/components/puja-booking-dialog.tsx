"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import type { Puja } from '@/types';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from '@/components/ui/dialog';
import { Calendar } from '@/components/ui/calendar';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Calendar as CalendarIcon, Clock } from 'lucide-react';
import { format } from 'date-fns';

interface PujaBookingDialogProps {
  puja: Puja;
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
}

// Generate time slots for the day
const generateTimeSlots = () => {
  const slots = [];
  for (let i = 8; i <= 20; i++) {
    slots.push(`${i.toString().padStart(2, '0')}:00`);
    slots.push(`${i.toString().padStart(2, '0')}:30`);
  }
  return slots;
};

export function PujaBookingDialog({ puja, isOpen, onOpenChange }: PujaBookingDialogProps) {
  const router = useRouter();
  const [date, setDate] = useState<Date | undefined>(new Date());
  const [time, setTime] = useState<string | undefined>();
  const timeSlots = generateTimeSlots();

  const handleBooking = () => {
    // For now, just redirects to priests page. In a real app, you'd pass the puja, date, and time.
    // It could also first check for user's location.
    router.push('/priests');
    onOpenChange(false);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle className='font-headline'>Book Puja: {puja.name}</DialogTitle>
          <DialogDescription>
            Select a date and time to find available pandits near you.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="flex flex-col items-center gap-4">
            <h4 className="font-semibold flex items-center gap-2"><CalendarIcon className='w-4 h-4' />Select Date</h4>
            <Calendar
              mode="single"
              selected={date}
              onSelect={setDate}
              className="rounded-md border"
              disabled={(d) => d < new Date(new Date().setDate(new Date().getDate() - 1))}
            />
          </div>
           <div className="flex flex-col items-center gap-4">
             <h4 className="font-semibold flex items-center gap-2"><Clock className='w-4 h-4' />Select Time</h4>
             <Select onValueChange={setTime} value={time}>
                <SelectTrigger className="w-[280px]">
                    <SelectValue placeholder="Select a time slot" />
                </SelectTrigger>
                <SelectContent>
                    {timeSlots.map(slot => (
                        <SelectItem key={slot} value={slot}>{slot}</SelectItem>
                    ))}
                </SelectContent>
             </Select>
           </div>
        </div>
        <DialogFooter>
          <Button 
            type="button" 
            onClick={handleBooking} 
            disabled={!date || !time}
            className="w-full"
            size="lg"
          >
            Find a Pandit
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
