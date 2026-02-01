'use client';

import { useState } from 'react';
import BookingContainer from './BookingContainer';
import AdminContainer from './AdminContainer';
import { Button } from './ui/button';
import { Calendar, Settings } from 'lucide-react';

export default function AppShell() {
  const [view, setView] = useState<'booking' | 'admin'>('booking');

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <div className="border-b border-border bg-card sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-4 py-4">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div className="flex items-center gap-2">
              <div className="h-8 w-8 rounded-lg bg-primary flex items-center justify-center">
                <Calendar className="h-5 w-5 text-primary-foreground" />
              </div>
              <h1 className="text-xl font-bold text-foreground">Scheduling System</h1>
            </div>

            <div className="flex gap-2">
              <Button
                variant={view === 'booking' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setView('booking')}
                className="gap-2"
              >
                <Calendar className="h-4 w-4" />
                Book Appointment
              </Button>
              <Button
                variant={view === 'admin' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setView('admin')}
                className="gap-2"
              >
                <Settings className="h-4 w-4" />
                Manage Availability
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div>
        {view === 'booking' && <BookingContainer />}
        {view === 'admin' && <AdminContainer />}
      </div>
    </div>
  );
}
