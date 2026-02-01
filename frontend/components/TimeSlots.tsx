'use client';

import { Clock } from 'lucide-react';

export interface Slot {
  id: string;
  time: string;
  available: boolean;
}

export interface TimeSlotsProps {
  slots: Slot[];
  selectedSlot: string | null;
  onSlotSelect: (slotId: string) => void;
  loading: boolean;
}

export default function TimeSlots({ slots, selectedSlot, onSlotSelect, loading }: TimeSlotsProps) {
  if (loading) {
    return (
      <div className="space-y-2">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="h-12 bg-muted rounded-md animate-pulse" />
        ))}
      </div>
    );
  }

  if (slots.length === 0) {
    return (
      <div className="text-center py-8">
        <Clock className="h-8 w-8 text-muted-foreground mx-auto mb-2" />
        <p className="text-muted-foreground">No time slots available for this date</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
      {slots.map((slot) => (
        <button
          key={slot.id}
          onClick={() => slot.available && onSlotSelect(slot.id)}
          disabled={!slot.available}
          className={`
            py-3 px-4 rounded-md font-medium text-sm transition-all
            ${slot.available
              ? selectedSlot === slot.id
                ? 'bg-primary text-primary-foreground ring-2 ring-primary/50'
                : 'bg-card border border-border text-foreground hover:border-primary hover:bg-secondary cursor-pointer'
              : 'bg-muted text-muted-foreground cursor-not-allowed opacity-50'
            }
          `}
        >
          {slot.time}
        </button>
      ))}
    </div>
  );
}
