<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class TimeSlot extends Model
{
    use HasFactory;

    protected $fillable = [
        'appointment_id',
        'guest_id',
        'start_time',
        'end_time',
        'is_booked',
    ];

    protected $casts = [
        'start_time' => 'datetime',
        'end_time' => 'datetime',
        'is_booked' => 'boolean',
    ];

    public function appointment()
    {
        return $this->belongsTo(Appointment::class);
    }

    public function guest()
    {
        return $this->belongsTo(User::class, 'guest_id');
    }

    public function scopeAvailable($query)
    {
        return $query->where('is_booked', false);
    }

    public function scopeBooked($query)
    {
        return $query->where('is_booked', true);
    }

    public function scopeInTimeRange($query, $startTime, $endTime)
    {
        return $query->where('start_time', '>=', $startTime)
                    ->where('end_time', '<=', $endTime);
    }

    public function book(?int $guestId = null)
    {
        $this->is_booked = true;
        if ($guestId !== null) {
            $this->guest_id = $guestId;
        }
        $this->save();
    }

    public function release()
    {
        $this->is_booked = false;
        $this->guest_id = null;
        $this->save();
    }

    public function isAvailable()
    {
        return !$this->is_booked;
    }
}
