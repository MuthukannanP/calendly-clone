<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;
use App\Models\Availability;

class AvailabilityController extends Controller
{
    public function index(Request $request)
    {
        $availabilities = Availability::with('user')
            ->orderBy('day_of_week')
            ->orderBy('start_time')
            ->get();

        return response()->json(['availability' => $availabilities]);
    }

    public function store(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'dayOfWeek' => 'required|integer|min:0|max:6',
            'startTime' => 'required|date_format:H:i',
            'endTime' => 'required|date_format:H:i|after:startTime',
        ]);

        if ($validator->fails()) {
            return response()->json(['errors' => $validator->errors()], 422);
        }

        $availability = Availability::create([
            'user_id' => 1, // Default user
            'day_of_week' => $request->dayOfWeek,
            'start_time' => $request->startTime,
            'end_time' => $request->endTime,
            'is_available' => true,
        ]);

        return response()->json(['message' => 'Availability updated successfully', 'availability' => $availability]);
    }
}
