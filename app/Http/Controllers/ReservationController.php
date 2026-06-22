<?php

namespace App\Http\Controllers;

use App\Models\CafeTable;
use App\Models\Reservation;
use Carbon\Carbon;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Validation\ValidationException;

class ReservationController extends Controller
{
    public function index(): JsonResponse
    {
        $reservations = Reservation::query()
            ->upcoming()
            ->visibleToGuests()
            ->with('table:id,name,area')
            ->orderBy('reservation_date')
            ->orderBy('reservation_time')
            ->get();

        return response()->json([
            'reservations' => $reservations->map(function (Reservation $reservation) {
                return [
                    'id' => $reservation->id,
                    'customer_name' => $reservation->customer_name,
                    'phone' => $reservation->phone,
                    'reservation_date' => $reservation->reservation_date?->format('Y-m-d'),
                    'reservation_time' => $reservation->reservation_time,
                    'guests' => $reservation->guests,
                    'table_area' => $reservation->table?->area ?? $reservation->table_area,
                    'table_name' => $reservation->table?->name,
                    'notes' => $reservation->notes,
                    'status' => $reservation->status,
                ];
            }),
        ]);
    }

    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'table_id' => ['required', 'integer', 'exists:cafe_tables,id'],
            'customer_name' => ['required', 'string', 'max:120'],
            'phone' => ['required', 'string', 'max:30'],
            'reservation_date' => ['required', 'date', 'after_or_equal:today'],
            'reservation_time' => ['required', 'date_format:H:i'],
            'guests' => ['required', 'integer', 'min:1', 'max:12'],
            'notes' => ['nullable', 'string', 'max:500'],
        ]);

        $table = CafeTable::query()
            ->whereKey($validated['table_id'])
            ->where('is_active', true)
            ->firstOrFail();

        $reservationMoment = Carbon::createFromFormat(
            'Y-m-d H:i',
            "{$validated['reservation_date']} {$validated['reservation_time']}"
        );

        if ($reservationMoment->isPast()) {
            throw ValidationException::withMessages([
                'reservation_time' => 'Choose a future time slot for this reservation.',
            ]);
        }

        if ($validated['guests'] > $table->seats) {
            throw ValidationException::withMessages([
                'guests' => "This table is prepared for up to {$table->seats} guests.",
            ]);
        }

        $slotIsTaken = Reservation::query()
            ->where('table_id', $table->id)
            ->whereDate('reservation_date', $validated['reservation_date'])
            ->where('reservation_time', $validated['reservation_time'])
            ->blocking()
            ->exists();

        if ($slotIsTaken) {
            throw ValidationException::withMessages([
                'table_id' => 'This table is already booked for the selected time.',
            ]);
        }

        $reservation = Reservation::create([
            ...$validated,
            'user_id' => $request->user()?->id,
            'table_id' => $table->id,
            'table_area' => $table->area,
            'status' => Reservation::STATUS_PENDING,
        ]);

        $reservation->load('table:id,name,area,image_url,seats');

        return response()->json([
            'message' => "Reservation request sent for {$table->name}. Waiting for admin confirmation.",
            'reservation' => $reservation,
        ], 201);
    }
}
