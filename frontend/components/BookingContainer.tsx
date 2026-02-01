'use client';

import { useState, useEffect } from 'react';
import DatePicker from './DatePicker';
import TimeSlots, { type Slot } from './TimeSlots';
import BookingForm from './BookingForm';
import SuccessModal from './SuccessModal';
import { AlertCircle } from 'lucide-react';

interface TimeSlotData {
  slots: Slot[];
  error?: string;
}

export default function BookingContainer() {
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null);
  const [slots, setSlots] = useState<Slot[]>([]);
  const [slotsLoading, setSlotsLoading] = useState(false);
  const [slotsError, setSlotsError] = useState<string | null>(null);

  const [bookingLoading, setBookingLoading] = useState(false);
  const [bookingError, setBookingError] = useState<string | null>(null);

  const [successData, setSuccessData] = useState<{
    date: string;
    time: string;
    name: string;
    email: string;
  } | null>(null);

  // Fetch slots when date changes
  useEffect(() => {
    if (!selectedDate) {
      setSlots([]);
      setSelectedSlot(null);
      return;
    }

    const fetchSlots = async () => {
      setSlotsLoading(true);
      setSlotsError(null);
      setSelectedSlot(null);

      try {
        const formattedDate = selectedDate.toISOString().split('T')[0];
        const apiUrl = import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000';
        const response = await fetch(`${apiUrl}/api/slots?date=${formattedDate}`);

        if (!response.ok) {
          throw new Error(`Failed to fetch slots: ${response.statusText}`);
        }

        const data: TimeSlotData = await response.json();

        if (data.error) {
          setSlotsError(data.error);
          setSlots([]);
        } else {
          setSlots(data.slots || []);
        }
      } catch (err) {
        setSlotsError(err instanceof Error ? err.message : 'Failed to load time slots');
        setSlots([]);
      } finally {
        setSlotsLoading(false);
      }
    };

    const timer = setTimeout(fetchSlots, 300);
    return () => clearTimeout(timer);
  }, [selectedDate]);

  const handleBooking = async (data: { name: string; email: string }) => {
    if (!selectedDate || !selectedSlot) return;

    setBookingLoading(true);
    setBookingError(null);

    try {
      const selectedSlotObj = slots.find((s) => s.id === selectedSlot);
      if (!selectedSlotObj) {
        throw new Error('Selected slot not found');
      }

      if (!selectedSlotObj.available) {
        throw new Error('This slot is no longer available. Please select another time.');
      }

      const apiUrl = import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000';
      const response = await fetch(`${apiUrl}/api/bookings`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          date: selectedDate.toISOString().split('T')[0],
          slotId: selectedSlot,
          time: selectedSlotObj.time,
          name: data.name,
          email: data.email,
        }),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        
        // Handle Laravel validation errors
        if (errorData.errors && errorData.errors.email) {
          throw new Error(errorData.errors.email[0]);
        }
        
        // Handle single error messages
        if (errorData.error) {
          throw new Error(errorData.error);
        }
        
        // Handle message field
        if (errorData.message) {
          throw new Error(errorData.message);
        }
        
        throw new Error(`Booking failed: ${response.statusText}`);
      }

      await response.json();

      // Show success modal
      setSuccessData({
        date: selectedDate.toLocaleDateString('en-US', {
          weekday: 'short',
          month: 'short',
          day: 'numeric',
          year: 'numeric',
        }),
        time: selectedSlotObj.time,
        name: data.name,
        email: data.email,
      });

      // Reset form
      setSelectedDate(null);
      setSelectedSlot(null);
      setSlots([]);
    } catch (err) {
      setBookingError(err instanceof Error ? err.message : 'Failed to confirm booking');
    } finally {
      setBookingLoading(false);
    }
  };

  const handleSuccessClose = () => {
    setSuccessData(null);
  };

  const selectedSlotObj = slots.find((s) => s.id === selectedSlot);

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-4xl mx-auto px-4 py-8 sm:py-12">
        {/* Header */}
        <div className="mb-8 sm:mb-12">
          <h1 className="text-3xl sm:text-4xl font-bold text-foreground mb-2 text-balance">
            Schedule an Appointment
          </h1>
          <p className="text-muted-foreground text-balance">
            Select your preferred date and time to book an appointment with us.
          </p>
        </div>

        {/* Main content grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left column: Date picker */}
          <div className="lg:col-span-1">
            <div className="sticky top-8">
              <h2 className="text-lg font-semibold text-foreground mb-4">Select Date</h2>
              <DatePicker onDateSelect={setSelectedDate} selectedDate={selectedDate} />
            </div>
          </div>

          {/* Right column: Time slots and form */}
          <div className="lg:col-span-2 space-y-8">
            {/* Time slots section */}
            <div>
              <h2 className="text-lg font-semibold text-foreground mb-4">Select Time</h2>

              {selectedDate ? (
                <>
                  {slotsError ? (
                    <div className="rounded-lg bg-destructive/10 border border-destructive/30 p-4 flex gap-3">
                      <AlertCircle className="h-5 w-5 text-destructive flex-shrink-0 mt-0.5" />
                      <div>
                        <p className="font-medium text-destructive">Unable to load time slots</p>
                        <p className="text-sm text-destructive/80">{slotsError}</p>
                      </div>
                    </div>
                  ) : (
                    <TimeSlots
                      slots={slots}
                      selectedSlot={selectedSlot}
                      onSlotSelect={setSelectedSlot}
                      loading={slotsLoading}
                    />
                  )}
                </>
              ) : (
                <div className="text-center py-12 rounded-lg bg-muted/30 border border-border">
                  <p className="text-muted-foreground">Select a date to view available times</p>
                </div>
              )}
            </div>

            {/* Booking form section */}
            <div className="rounded-lg border border-border bg-card p-6">
              <h2 className="text-lg font-semibold text-foreground mb-4">Your Details</h2>
              <BookingForm
                selectedDate={selectedDate}
                selectedSlotTime={selectedSlotObj?.time || null}
                onSubmit={handleBooking}
                loading={bookingLoading}
                error={bookingError}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Success modal */}
      {successData && (
        <SuccessModal
          isOpen={!!successData}
          date={successData.date}
          time={successData.time}
          name={successData.name}
          email={successData.email}
          onClose={handleSuccessClose}
        />
      )}
    </div>
  );
}
