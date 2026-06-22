<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\User;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;
use Illuminate\Validation\ValidationException;

class UserManagementController extends Controller
{
    public function index(): JsonResponse
    {
        $users = User::query()
            ->orderBy('name')
            ->orderBy('email')
            ->get();

        return response()->json([
            'summary' => [
                'all' => $users->count(),
                'admins' => $users->where('role', User::ROLE_ADMIN)->count(),
                'customers' => $users->where('role', User::ROLE_CUSTOMER)->count(),
            ],
            'users' => $users->map(function (User $user) {
                return [
                    'id' => $user->id,
                    'name' => $user->name,
                    'email' => $user->email,
                    'role' => $user->role,
                    'created_at' => $user->created_at?->toIso8601String(),
                ];
            })->values(),
        ]);
    }

    public function updateRole(Request $request, User $user): JsonResponse
    {
        $validated = $request->validate([
            'role' => ['required', 'string', Rule::in(User::ROLES)],
        ]);

        if (
            $request->user()?->is($user)
            && $validated['role'] !== User::ROLE_ADMIN
        ) {
            throw ValidationException::withMessages([
                'role' => 'You cannot remove the admin role from your current account.',
            ]);
        }

        $user->update([
            'role' => $validated['role'],
        ]);

        return response()->json([
            'message' => "Role updated for {$user->name}.",
            'user' => [
                'id' => $user->id,
                'role' => $user->role,
            ],
        ]);
    }
}
