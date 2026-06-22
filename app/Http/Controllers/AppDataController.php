<?php

namespace App\Http\Controllers;

use App\Models\CafeTable;
use App\Models\Reservation;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class AppDataController extends Controller
{
    public function show(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'reservation_date' => ['nullable', 'date', 'after_or_equal:today'],
            'reservation_time' => ['nullable', 'date_format:H:i'],
        ]);

        $reservationDate = $validated['reservation_date'] ?? now()->toDateString();
        $reservationTime = $validated['reservation_time'] ?? '19:00';

        $bookedTableIds = Reservation::query()
            ->blocking()
            ->whereDate('reservation_date', $reservationDate)
            ->where('reservation_time', $reservationTime)
            ->pluck('table_id')
            ->filter()
            ->all();

        $tables = CafeTable::query()
            ->where('is_active', true)
            ->orderByDesc('is_featured')
            ->orderBy('seats')
            ->get()
            ->map(function (CafeTable $table) use ($bookedTableIds, $reservationTime) {
                $isAvailable = ! in_array($table->id, $bookedTableIds, true);

                return [
                    'id' => $table->id,
                    'name' => $table->name,
                    'slug' => $table->slug,
                    'area' => $table->area,
                    'seats' => $table->seats,
                    'short_description' => $table->short_description,
                    'availability_hint' => $table->availability_hint,
                    'image_url' => $table->image_url,
                    'price_note' => $table->price_note,
                    'is_featured' => $table->is_featured,
                    'is_available' => $isAvailable,
                    'status_label' => $isAvailable ? 'Available' : 'Booked',
                    'status_note' => $isAvailable
                        ? "Free for {$reservationTime} reservations."
                        : "Already reserved for {$reservationTime}.",
                ];
            })
            ->values();

        $reservations = Reservation::query()
            ->upcoming()
            ->visibleToGuests()
            ->with('table:id,name,area')
            ->orderBy('reservation_date')
            ->orderBy('reservation_time')
            ->limit(8)
            ->get()
            ->map(function (Reservation $reservation) {
                return [
                    'id' => $reservation->id,
                    'customer_name' => $reservation->customer_name,
                    'phone' => $reservation->phone,
                    'reservation_date' => $reservation->reservation_date?->format('Y-m-d'),
                    'reservation_time' => $reservation->reservation_time,
                    'guests' => $reservation->guests,
                    'status' => $reservation->status,
                    'table_name' => $reservation->table?->name,
                    'table_area' => $reservation->table?->area ?? $reservation->table_area,
                    'notes' => $reservation->notes,
                ];
            })
            ->values();

        return response()->json([
            'user' => $request->user()?->only(['id', 'name', 'email', 'role']),
            'reservation_date' => $reservationDate,
            'reservation_time' => $reservationTime,
            'tables' => $tables,
            'reservations' => $reservations,
        ]);
    }
}
