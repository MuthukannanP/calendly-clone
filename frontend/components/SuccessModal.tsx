'use client';

import { Check } from 'lucide-react';

export interface SuccessModalProps {
  isOpen: boolean;
  date: string;
  time: string;
  name: string;
  email: string;
  onClose: () => void;
}

export default function SuccessModal({ isOpen, date, time, name, email, onClose }: SuccessModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50 backdrop-blur-sm">
      <div className="bg-card rounded-lg shadow-2xl w-full max-w-md border border-border overflow-hidden animate-in fade-in zoom-in-95 duration-300">
        {/* Success icon */}
        <div className="flex justify-center pt-8 pb-4">
          <div className="relative">
            <div className="absolute inset-0 bg-primary/20 rounded-full blur-xl" />
            <div className="relative w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
              <Check className="h-8 w-8 text-primary" />
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="px-6 py-6 text-center space-y-4">
          <h2 className="text-2xl font-bold text-foreground">Booking Confirmed!</h2>

          <p className="text-muted-foreground">
            Your appointment has been successfully scheduled.
          </p>

          {/* Booking details */}
          <div className="bg-secondary/50 border border-border rounded-lg p-4 space-y-3 my-4 text-left">
            <div>
              <p className="text-xs text-muted-foreground uppercase tracking-wider font-semibold mb-1">
                Date & Time
              </p>
              <p className="text-base font-semibold text-foreground">
                {date} at {time}
              </p>
            </div>

            <div className="border-t border-border pt-3">
              <p className="text-xs text-muted-foreground uppercase tracking-wider font-semibold mb-1">
                Name
              </p>
              <p className="text-sm text-foreground">{name}</p>
            </div>

            <div className="border-t border-border pt-3">
              <p className="text-xs text-muted-foreground uppercase tracking-wider font-semibold mb-1">
                Email
              </p>
              <p className="text-sm text-foreground break-all">{email}</p>
            </div>
          </div>

          <p className="text-sm text-muted-foreground">
            A confirmation email has been sent to <span className="font-medium text-foreground">{email}</span>
          </p>

          {/* Close button */}
          <button
            onClick={onClose}
            className="w-full mt-4 py-2.5 rounded-md font-medium bg-primary text-primary-foreground hover:bg-primary/90 transition-all active:scale-95"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
}
