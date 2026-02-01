'use client';

import React from "react"

import { User, Mail, AlertCircle, Loader2 } from 'lucide-react';
import { useState } from 'react';

export interface BookingFormProps {
  selectedDate: Date | null;
  selectedSlotTime: string | null;
  onSubmit: (data: { name: string; email: string }) => Promise<void>;
  loading: boolean;
  error: string | null;
}

export default function BookingForm({
  selectedDate,
  selectedSlotTime,
  onSubmit,
  loading,
  error,
}: BookingFormProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [localError, setLocalError] = useState<string | null>(null);

  const isDisabled = !selectedDate || !selectedSlotTime || loading;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLocalError(null);

    if (!name.trim()) {
      setLocalError('Please enter your name');
      return;
    }

    if (!email.trim()) {
      setLocalError('Please enter your email');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setLocalError('Please enter a valid email');
      return;
    }

    try {
      await onSubmit({ name: name.trim(), email: email.trim() });
    } catch (err) {
      setLocalError(err instanceof Error ? err.message : 'Failed to confirm booking');
    }
  };

  const displayError = error || localError;
  const formattedDate = selectedDate?.toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
  });

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {/* Info summary */}
      {selectedDate && selectedSlotTime && (
        <div className="rounded-lg bg-secondary/30 border border-border p-3 text-sm">
          <p className="text-foreground font-medium">
            {formattedDate} at {selectedSlotTime}
          </p>
        </div>
      )}

      {/* Error message */}
      {displayError && (
        <div className="rounded-lg bg-destructive/10 border border-destructive/30 p-3 flex gap-2">
          <AlertCircle className="h-5 w-5 text-destructive flex-shrink-0 mt-0.5" />
          <p className="text-sm text-destructive">{displayError}</p>
        </div>
      )}

      {/* Name input */}
      <div>
        <label htmlFor="name" className="block text-sm font-medium text-foreground mb-2">
          Full Name
        </label>
        <div className="relative">
          <User className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground pointer-events-none" />
          <input
            id="name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="John Doe"
            disabled={loading}
            className="w-full pl-10 pr-4 py-2.5 rounded-md border border-border bg-card text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary disabled:opacity-50 disabled:cursor-not-allowed transition-all"
          />
        </div>
      </div>

      {/* Email input */}
      <div>
        <label htmlFor="email" className="block text-sm font-medium text-foreground mb-2">
          Email Address
        </label>
        <div className="relative">
          <Mail className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground pointer-events-none" />
          <input
            id="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="john@example.com"
            disabled={loading}
            className="w-full pl-10 pr-4 py-2.5 rounded-md border border-border bg-card text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary disabled:opacity-50 disabled:cursor-not-allowed transition-all"
          />
        </div>
      </div>

      {/* Submit button */}
      <button
        type="submit"
        disabled={isDisabled}
        className={`w-full py-2.5 rounded-md font-medium transition-all flex items-center justify-center gap-2
          ${isDisabled
            ? 'bg-muted text-muted-foreground cursor-not-allowed'
            : 'bg-primary text-primary-foreground hover:bg-primary/90 active:scale-95'
          }
        `}
      >
        {loading ? (
          <>
            <Loader2 className="h-5 w-5 animate-spin" />
            Confirming...
          </>
        ) : (
          'Confirm Booking'
        )}
      </button>

      {/* Help text */}
      <p className="text-xs text-muted-foreground text-center">
        {!selectedDate ? 'Select a date to continue' : !selectedSlotTime ? 'Select a time slot to continue' : 'Complete your booking details above'}
      </p>
    </form>
  );
}
