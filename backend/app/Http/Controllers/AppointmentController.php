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
        
        // Get all appointments for the given date
        $appointments = Appointment::whereDate('start_time', $date)
            ->where('status', 'confirmed')
            ->with('timeSlots')
            ->get();

        $slots = [];
        
        foreach ($appointments as $appointment) {
            foreach ($appointment->timeSlots as $timeSlot) {
                $slots[] = [
                    'id' => $timeSlot->id,
                    'time' => Carbon::parse($timeSlot->start_time)->format('h:i A'),
                    'available' => !$timeSlot->is_booked,
                    'appointment_id' => $appointment->id
                ];
            }
        }

        // If no appointments exist, create default slots
        if (empty($slots)) {
            $slots = $this->generateDefaultSlots($date);
        }

        return response()->json(['slots' => $slots]);
    }

    public function createBooking(Request $request)
    {
        $request->validate([
            'date' => 'required|date_format:Y-m-d',
            'slotId' => 'required|string',
            'time' => 'required|string',
            'name' => 'required|string|max:255',
            'email' => 'required|email|max:255'
        ]);

        try {
            // Check if it's a default slot (starts with 'default_')
            if (str_starts_with($request->slotId, 'default_')) {
                // Create a new appointment and time slot for default slots
                $appointment = Appointment::create([
                    'host_id' => 1, // Default host user
                    'title' => 'Appointment with ' . $request->name,
                    'description' => 'Booking for ' . $request->email,
                    'start_time' => $request->date . ' ' . $request->time,
                    'end_time' => $request->date . ' ' . date('H:i', strtotime($request->time) + 1800), // +30 minutes
                    'status' => 'confirmed',
                ]);

                // Create time slot
                $slot = TimeSlot::create([
                    'appointment_id' => $appointment->id,
                    'guest_id' => null,
                    'start_time' => $request->date . ' ' . $request->time,
                    'end_time' => $request->date . ' ' . date('H:i', strtotime($request->time) + 1800),
                    'is_booked' => false,
                ]);
            } else {
                // Handle existing slot
                $slot = TimeSlot::findOrFail($request->slotId);
                
                if ($slot->is_booked) {
                    return response()->json(['error' => 'This slot is already booked'], 422);
                }
            }

            // Create or get user
            $user = User::firstOrCreate(
                ['email' => $request->email],
                ['name' => $request->name, 'password' => Hash::make(uniqid())]
            );

            // Book the slot
            $slot->book($user->id);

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
