<?php

namespace Database\Seeders;

use App\Models\Appointment;
use App\Models\TimeSlot;
use App\Models\User;
use Carbon\Carbon;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class BookingSeeder extends Seeder
{
    public function run(): void
    {
        $host = User::firstOrCreate(
            ['email' => 'host@example.com'],
            ['name' => 'Demo Host', 'password' => Hash::make('password')]
        );

        $start = Carbon::tomorrow()->setTime(9, 0, 0);
        $end = Carbon::tomorrow()->setTime(17, 0, 0);

        $appointment = Appointment::firstOrCreate(
            [
                'host_id' => $host->id,
                'title' => '30-Minute Meeting',
            ],
            [
                'guest_id' => null,
                'description' => 'Book a demo call',
                'start_time' => $start,
                'end_time' => $end,
                'status' => 'pending',
            ]
        );

        $appointment->update(['start_time' => $start, 'end_time' => $end]);
        $appointment->timeSlots()->delete();

        $slotStart = $start->copy();
        $interval = 30;
        while ($slotStart->copy()->addMinutes($interval)->lte($end)) {
            TimeSlot::create([
                'appointment_id' => $appointment->id,
                'start_time' => $slotStart->copy(),
                'end_time' => $slotStart->copy()->addMinutes($interval),
                'is_booked' => false,
            ]);
            $slotStart->addMinutes($interval);
        }
    }
}
