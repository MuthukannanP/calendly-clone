<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\AppointmentController;
use App\Http\Controllers\AvailabilityController;

Route::controller(AppointmentController::class)->group(function () {
    // Public routes for booking (no auth required)
    Route::get('/slots', 'getSlotsByDate');
    Route::post('/bookings', 'createBooking');
});

Route::controller(AvailabilityController::class)->prefix('admin')->group(function () {
    // Admin routes (no auth for simplicity)
    Route::get('/availability', 'index');
    Route::post('/availability', 'store');
});