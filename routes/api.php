<?php

use App\Http\Controllers\Admin\ReservationManagementController;
use App\Http\Controllers\Admin\UserManagementController;
use App\Http\Controllers\AppDataController;
use App\Http\Controllers\Auth\AuthenticatedSessionController;
use App\Http\Controllers\Auth\RegisteredUserController;
use App\Http\Controllers\ReservationController;
use Illuminate\Support\Facades\Route;

Route::middleware('web')->group(function () {
    Route::get('/app', [AppDataController::class, 'show']);
    Route::get('/reservations', [ReservationController::class, 'index']);

    Route::middleware('guest')->group(function () {
        Route::post('/login', [AuthenticatedSessionController::class, 'store']);
        Route::post('/register', [RegisteredUserController::class, 'store']);
    });

    Route::middleware('auth')->group(function () {
        Route::post('/logout', [AuthenticatedSessionController::class, 'destroy']);
        Route::post('/reservations', [ReservationController::class, 'store']);
    });

    Route::middleware(['auth', 'admin'])->prefix('admin')->group(function () {
        Route::get('/reservations', [ReservationManagementController::class, 'index']);
        Route::patch('/reservations/{reservation}/status', [ReservationManagementController::class, 'updateStatus']);
        Route::get('/users', [UserManagementController::class, 'index']);
        Route::patch('/users/{user}/role', [UserManagementController::class, 'updateRole']);
    });
});
