<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Carbon\Carbon;
use App\Models\Appointment;
use App\Models\TimeSlot;
use App\Models\User;

class AppointmentController extends Controller
{
    // Frontend-compatible methods
    public function getSlotsByDate(Request $request)
    {
        $request->validate([
            'date' => 'required|date_format:Y-m-d'
        ]);

        $date = $request->date;
        
        // Generate all possible slots for the date
        $allSlots = $this->generateDefaultSlots($date);
        
        // Get all booked slots for the given date
        $bookedSlots = TimeSlot::whereDate('start_time', $date)
            ->where('is_booked', true)
            ->get()
            ->keyBy(function($slot) {
                return Carbon::parse($slot->start_time)->format('h:i A');
            });

        // Mark booked slots as unavailable
        foreach ($allSlots as &$slot) {
            if (isset($bookedSlots[$slot['time']])) {
                $slot['available'] = false;
                $slot['appointment_id'] = $bookedSlots[$slot['time']]->appointment_id;
            }
        }

        return response()->json(['slots' => $allSlots]);
    }

    public function createBooking(Request $request)
    {
        $request->validate([
            'date' => 'required|date_format:Y-m-d',
            'slotId' => 'required|string',
            'time' => 'required|string',
            'name' => 'required|string|max:255',
            'email' => [
                'required',
                'email',
                'max:255',
                function ($attribute, $value, $fail) use ($request) {
                    // Check appointments with guest relationship
                    $exists = Appointment::whereHas('guest', function ($query) use ($value) {
                        $query->where('email', $value);
                    })
                    ->whereDate('start_time', $request->date)
                    ->exists();

                    // Also check through time slots for more comprehensive check
                    if (!$exists) {
                        $exists = TimeSlot::whereHas('guest', function ($query) use ($value) {
                            $query->where('email', $value);
                        })
                        ->whereHas('appointment', function ($query) use ($request) {
                            $query->whereDate('start_time', $request->date);
                        })
                        ->exists();
                    }

                    if ($exists) {
                        $fail('You already have an appointment scheduled for this date.');
                    }
                },
            ],
        ], [
            'email.required' => 'Email address is required',
            'email.email' => 'Please enter a valid email address',
            'name.required' => 'Name is required',
            'date.required' => 'Date is required',
            'time.required' => 'Time is required',
        ]);

            // Create or get user first
            $user = User::firstOrCreate(
                ['email' => $request->email],
                ['name' => $request->name, 'password' => Hash::make(uniqid())]
            );

        try {
            // Check if it's a default slot (starts with 'default_')
            if (str_starts_with($request->slotId, 'default_')) {
                // Create a new appointment and time slot for default slots
                $appointment = Appointment::create([
                    'host_id' => 1, // Default host user
                    'guest_id' => $user->id, // Set guest_id immediately
                    'title' => 'Appointment with ' . $request->name,
                    'description' => 'Booking for ' . $request->email,
                    'start_time' => $request->date . ' ' . $request->time,
                    'end_time' => $request->date . ' ' . date('H:i', strtotime($request->time) + 1800), // +30 minutes
                    'status' => 'confirmed',
                ]);

                // Create time slot
                $slot = TimeSlot::create([
                    'appointment_id' => $appointment->id,
                    'guest_id' => $user->id, // Set guest_id immediately
                    'start_time' => $request->date . ' ' . $request->time,
                    'end_time' => $request->date . ' ' . date('H:i', strtotime($request->time) + 1800),
                    'is_booked' => true, // Mark as booked immediately since we're creating it for a booking
                ]);
            } else {
                // Handle existing slot
                $slot = TimeSlot::findOrFail($request->slotId);
                
                if ($slot->is_booked) {
                    return response()->json(['error' => 'This slot is already booked'], 422);
                }
                
                // Book the slot
                $slot->book($user->id);
            }

            return response()->json([
                'message' => 'Booking confirmed successfully',
                'booking' => [
                    'id' => $slot->id,
                    'date' => $request->date,
                    'time' => $request->time,
                    'name' => $request->name,
                    'email' => $request->email
                ]
            ]);

        } catch (\Exception $e) {
            return response()->json(['error' => 'Failed to create booking: ' . $e->getMessage()], 500);
        }
    }

    private function generateDefaultSlots($date)
    {
        $slots = [];
        $dateCarbon = Carbon::parse($date);
        
        // Generate slots for a typical business day (9 AM - 5 PM)
        $startHour = 9;
        $endHour = 17;
        
        for ($hour = $startHour; $hour < $endHour; $hour++) {
            for ($minute = 0; $minute < 60; $minute += 30) {
                $time = Carbon::parse($date)->setHour($hour)->setMinute($minute)->setSecond(0);
                
                $slots[] = [
                    'id' => 'default_' . $time->timestamp,
                    'time' => $time->format('h:i A'),
                    'available' => true,
                    'appointment_id' => null
                ];
            }
        }
        
        return $slots;
    }
}
