<?php

use Illuminate\Support\Facades\Route;

Route::view('/', 'app')->name('home');
Route::view('/reservations', 'app')->name('reservations');
Route::view('/login', 'app')->name('login');
Route::view('/register', 'app')->name('register');
Route::view('/booking/{table}', 'app')->name('booking');
Route::view('/admin/reservations', 'app')->name('admin.reservations');
Route::view('/admin/users', 'app')->name('admin.users');
