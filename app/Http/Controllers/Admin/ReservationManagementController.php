<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Reservation;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;
use Illuminate\Validation\ValidationException;

class ReservationManagementController extends Controller
{
    public function index(): JsonResponse
    {
        $reservations = Reservation::query()
            ->with(['table:id,name,area', 'user:id,name,email'])
            ->orderBy('reservation_date')
            ->orderBy('reservation_time')
            ->orderByDesc('created_at')
            ->get();

        return response()->json([
            'summary' => [
                'all' => $reservations->count(),
                'pending' => $reservations->where('status', Reservation::STATUS_PENDING)->count(),
                'confirmed' => $reservations->where('status', Reservation::STATUS_CONFIRMED)->count(),
                'completed' => $reservations->where('status', Reservation::STATUS_COMPLETED)->count(),
                'cancelled' => $reservations->where('status', Reservation::STATUS_CANCELLED)->count(),
            ],
            'reservations' => $reservations->map(function (Reservation $reservation) {
                return [
                    'id' => $reservation->id,
                    'customer_name' => $reservation->customer_name,
                    'customer_email' => $reservation->user?->email,
                    'phone' => $reservation->phone,
                    'reservation_date' => $reservation->reservation_date?->format('Y-m-d'),
                    'reservation_time' => $reservation->reservation_time,
                    'guests' => $reservation->guests,
                    'table_area' => $reservation->table?->area ?? $reservation->table_area,
                    'table_name' => $reservation->table?->name,
                    'notes' => $reservation->notes,
                    'status' => $reservation->status,
                    'updated_at' => $reservation->updated_at?->toIso8601String(),
                ];
            })->values(),
        ]);
    }

    public function updateStatus(Request $request, Reservation $reservation): JsonResponse
    {
        $validated = $request->validate([
            'status' => ['required', 'string', Rule::in(Reservation::ADMIN_STATUSES)],
        ]);

        if ($validated['status'] === Reservation::STATUS_CONFIRMED) {
            $slotIsTaken = Reservation::query()
                ->whereKeyNot($reservation->id)
                ->where('table_id', $reservation->table_id)
                ->whereDate(
                    'reservation_date',
                    $reservation->reservation_date?->format('Y-m-d')
                )
                ->where('reservation_time', $reservation->reservation_time)
                ->where('status', Reservation::STATUS_CONFIRMED)
                ->exists();

            if ($slotIsTaken) {
                throw ValidationException::withMessages([
                    'status' => 'This table already has a confirmed reservation for that slot.',
                ]);
            }
        }

        $reservation->update([
            'status' => $validated['status'],
        ]);

        return response()->json([
            'message' => match ($validated['status']) {
                Reservation::STATUS_CONFIRMED => 'Reservation accepted successfully.',
                Reservation::STATUS_CANCELLED => 'Reservation cancelled successfully.',
                Reservation::STATUS_COMPLETED => 'Reservation marked as completed.',
                default => 'Reservation status updated successfully.',
            },
            'reservation' => [
                'id' => $reservation->id,
                'status' => $reservation->status,
            ],
        ]);
    }
}
