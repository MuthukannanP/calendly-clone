<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\User;
use App\Models\Availability;
use App\Models\Appointment;
use Illuminate\Support\Facades\Hash;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        // Create admin user
        $admin = User::create([
            'name' => 'Admin User',
            'email' => 'admin@calendly.com',
            'password' => Hash::make('password'),
        ]);

        // Create regular users
        $users = [
            [
                'name' => 'John Doe',
                'email' => 'john@example.com',
                'password' => Hash::make('password'),
            ],
            [
                'name' => 'Jane Smith',
                'email' => 'jane@example.com',
                'password' => Hash::make('password'),
            ],
            [
                'name' => 'Bob Johnson',
                'email' => 'bob@example.com',
                'password' => Hash::make('password'),
            ],
        ];

        $createdUsers = [];
        foreach ($users as $userData) {
            $createdUsers[] = User::create($userData);
        }

        // Create availability for admin user (Monday-Friday, 9 AM - 5 PM)
        $adminAvailability = [
            ['day_of_week' => 1, 'start_time' => '09:00', 'end_time' => '17:00'], // Monday
            ['day_of_week' => 2, 'start_time' => '09:00', 'end_time' => '17:00'], // Tuesday
            ['day_of_week' => 3, 'start_time' => '09:00', 'end_time' => '17:00'], // Wednesday
            ['day_of_week' => 4, 'start_time' => '09:00', 'end_time' => '17:00'], // Thursday
            ['day_of_week' => 5, 'start_time' => '09:00', 'end_time' => '17:00'], // Friday
        ];

        foreach ($adminAvailability as $availability) {
            Availability::create([
                'user_id' => $admin->id,
                'day_of_week' => $availability['day_of_week'],
                'start_time' => $availability['start_time'],
                'end_time' => $availability['end_time'],
                'is_available' => true,
            ]);
        }

        // Create some sample appointments
        $tomorrow = now()->addDay();
        $appointments = [
            [
                'title' => 'Team Meeting',
                'description' => 'Weekly team sync to discuss project progress',
                'start_time' => $tomorrow->copy()->setTime(10, 0),
                'end_time' => $tomorrow->copy()->setTime(11, 0),
                'status' => 'confirmed',
            ],
            [
                'title' => 'Client Call',
                'description' => 'Initial consultation with new client',
                'start_time' => $tomorrow->copy()->setTime(14, 0),
                'end_time' => $tomorrow->copy()->setTime(15, 0),
                'status' => 'pending',
            ],
            [
                'title' => 'Project Review',
                'description' => 'Review of Q1 project deliverables',
                'start_time' => $tomorrow->copy()->addDay()->setTime(11, 0),
                'end_time' => $tomorrow->copy()->addDay()->setTime(12, 0),
                'status' => 'confirmed',
            ],
        ];

        foreach ($appointments as $index => $appointmentData) {
            $guest = $createdUsers[$index] ?? $createdUsers[0];
            
            Appointment::create([
                'host_id' => $admin->id,
                'guest_id' => $guest->id,
                'title' => $appointmentData['title'],
                'description' => $appointmentData['description'],
                'start_time' => $appointmentData['start_time'],
                'end_time' => $appointmentData['end_time'],
                'status' => $appointmentData['status'],
            ]);
        }

        $this->command->info('Database seeded successfully!');
        $this->command->info('Admin login: admin@calendly.com / password');
        $this->command->info('Sample users: john@example.com, jane@example.com, bob@example.com / password');
    }
}
