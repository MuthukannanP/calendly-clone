<?php

namespace App\Models;

// use Illuminate\Contracts\Auth\MustVerifyEmail;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;
use Laravel\Sanctum\HasApiTokens;

class User extends Authenticatable
{
    /** @use HasFactory<\Database\Factories\UserFactory> */
    use HasApiTokens, HasFactory, Notifiable;

    protected $fillable = [
        'name',
        'email',
        'password',
    ];

    protected $hidden = [
        'password',
        'remember_token',
    ];

    protected function casts(): array
    {
        return [
            'email_verified_at' => 'datetime',
            'password' => 'hashed',
        ];
    }

    public function availabilities()
    {
        return $this->hasMany(Availability::class);
    }

    public function hostedAppointments()
    {
        return $this->hasMany(Appointment::class, 'host_id');
    }

    public function guestAppointments()
    {
        return $this->hasMany(Appointment::class, 'guest_id');
    }

    public function allAppointments()
    {
        return Appointment::forUser($this->id);
    }

    public function getAvailableAvailability()
    {
        return $this->availabilities()->available()->get();
    }
}
