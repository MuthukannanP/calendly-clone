'use client';

import React from "react"

import { useState, useEffect } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Card } from './ui/card';
import { AlertCircle, Loader2, CheckCircle } from 'lucide-react';

interface AvailabilityRule {
  dayOfWeek: number;
  startTime: string;
  endTime: string;
}

const DAYS_OF_WEEK = [
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
  'Sunday',
];

export default function AdminAvailabilityForm() {
  const [dayOfWeek, setDayOfWeek] = useState<number>(1);
  const [startTime, setStartTime] = useState<string>('09:00');
  const [endTime, setEndTime] = useState<string>('17:00');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [availability, setAvailability] = useState<AvailabilityRule[]>([]);

  // Fetch existing availability on mount
  useEffect(() => {
    fetchAvailability();
  }, []);

  const fetchAvailability = async () => {
    try {
      const apiUrl = import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000';
      const response = await fetch(`${apiUrl}/api/admin/availability`);
      if (!response.ok) {
        throw new Error('Failed to fetch availability');
      }
      const data = await response.json();
      setAvailability(data.availability || []);
    } catch (err) {
      console.log('[v0] Failed to load availability:', err);
    }
  };

  const validateTimes = (): boolean => {
    if (!startTime || !endTime) {
      setError('Please select both start and end times');
      return false;
    }

    if (startTime >= endTime) {
      setError('Start time must be before end time');
      return false;
    }

    return true;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccessMessage(null);

    if (!validateTimes()) {
      return;
    }

    setLoading(true);

    try {
      const apiUrl = import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000';
      const response = await fetch(`${apiUrl}/api/admin/availability`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          dayOfWeek,
          startTime,
          endTime,
        }),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.error || 'Failed to save availability');
      }

      setSuccessMessage(`${DAYS_OF_WEEK[dayOfWeek]} availability updated to ${startTime} - ${endTime}`);

      // Refresh availability list
      await fetchAvailability();

      // Reset form
      setTimeout(() => {
        setSuccessMessage(null);
      }, 3000);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to save availability');
    } finally {
      setLoading(false);
    }
  };

  const getExistingAvailability = (day: number) => {
    return availability.find((a) => a.dayOfWeek === day);
  };

  return (
    <div className="space-y-6">
      {/* Form */}
      <Card className="p-6">
        <h2 className="text-lg font-semibold text-foreground mb-6">Add or Edit Availability</h2>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Day of week selector */}
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              Day of Week
            </label>
            <select
              value={dayOfWeek}
              onChange={(e) => setDayOfWeek(Number(e.target.value))}
              className="w-full px-3 py-2 border border-border rounded-md bg-background text-foreground"
            >
              {DAYS_OF_WEEK.map((day, index) => (
                <option key={index} value={index}>
                  {day}
                </option>
              ))}
            </select>
          </div>

          {/* Time inputs */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Start Time
              </label>
              <Input
                type="time"
                value={startTime}
                onChange={(e) => setStartTime(e.target.value)}
                className="w-full"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                End Time
              </label>
              <Input
                type="time"
                value={endTime}
                onChange={(e) => setEndTime(e.target.value)}
                className="w-full"
              />
            </div>
          </div>

          {/* Error message */}
          {error && (
            <div className="rounded-lg bg-destructive/10 border border-destructive/30 p-4 flex gap-3">
              <AlertCircle className="h-5 w-5 text-destructive flex-shrink-0 mt-0.5" />
              <p className="text-sm text-destructive">{error}</p>
            </div>
          )}

          {/* Success message */}
          {successMessage && (
            <div className="rounded-lg bg-green-50 border border-green-200 p-4 flex gap-3">
              <CheckCircle className="h-5 w-5 text-green-600 flex-shrink-0 mt-0.5" />
              <p className="text-sm text-green-700">{successMessage}</p>
            </div>
          )}

          {/* Submit button */}
          <Button
            type="submit"
            disabled={loading}
            className="w-full"
          >
            {loading ? (
              <>
                <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                Saving...
              </>
            ) : (
              'Save Availability'
            )}
          </Button>
        </form>
      </Card>

      {/* Current availability list */}
      <Card className="p-6">
        <h2 className="text-lg font-semibold text-foreground mb-4">Current Weekly Schedule</h2>

        {availability.length === 0 ? (
          <div className="text-center py-8 text-muted-foreground">
            <p>No availability rules configured yet.</p>
            <p className="text-sm mt-1">Add a schedule above to get started.</p>
          </div>
        ) : (
          <div className="space-y-2">
            {DAYS_OF_WEEK.map((day, index) => {
              const rule = getExistingAvailability(index);
              return (
                <div
                  key={index}
                  className="flex justify-between items-center p-3 rounded-md bg-muted/30 border border-border"
                >
                  <span className="font-medium text-foreground">{day}</span>
                  <span className="text-sm text-muted-foreground">
                    {rule ? `${rule.startTime} - ${rule.endTime}` : 'Not configured'}
                  </span>
                </div>
              );
            })}
          </div>
        )}
      </Card>
    </div>
  );
}
