<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\AuthController;
use App\Http\Controllers\HotelController;
use App\Http\Controllers\RoomController;
use App\Http\Controllers\ReservationController;
use App\Http\Controllers\PaymentController;
use App\Http\Controllers\AdminController;

// ─── Routes publiques ─────────────────────────────────────
Route::post('/register', [AuthController::class, 'register']);
Route::post('/login',    [AuthController::class, 'login']);

Route::get('/hotels',              [HotelController::class, 'index']);
Route::get('/hotels/{id}',         [HotelController::class, 'show']);
Route::get('/hotels/{id}/rooms',   [RoomController::class, 'index']);
Route::get('/rooms/{id}/availability', [RoomController::class, 'checkAvailability']);


// ─── Routes protégées ─────────────────────────────────────
Route::middleware('auth:sanctum')->group(function () {

    Route::post('/logout', [AuthController::class, 'logout']);
    Route::get('/me',      [AuthController::class, 'me']);

    Route::get('/reservations',               [ReservationController::class, 'index']);
    Route::post('/reservations',              [ReservationController::class, 'store']);
    Route::get('/reservations/{id}',          [ReservationController::class, 'show']);
    Route::patch('/reservations/{id}/cancel', [ReservationController::class, 'cancel']);

    Route::post('/payment/stripe/intent',  [PaymentController::class, 'createStripeIntent']);
    Route::post('/payment/stripe/confirm', [PaymentController::class, 'confirmStripe']);
    Route::post('/payment/paypal/create',  [PaymentController::class, 'createPaypalOrder']);
    Route::post('/payment/paypal/capture', [PaymentController::class, 'capturePaypal']);
});


// ─── Routes Admin ─────────────────────────────────────────
Route::middleware('auth:sanctum')->prefix('admin')->group(function () {
    Route::get('/stats',                    [AdminController::class, 'stats']);
    Route::get('/hotels',                   [AdminController::class, 'hotels']);
    Route::post('/hotels',                  [AdminController::class, 'createHotel']);
    Route::put('/hotels/{id}',              [AdminController::class, 'updateHotel']);
    Route::delete('/hotels/{id}',           [AdminController::class, 'deleteHotel']);
    Route::post('/rooms',                   [AdminController::class, 'createRoom']);
    Route::put('/rooms/{id}',               [AdminController::class, 'updateRoom']);
    Route::delete('/rooms/{id}',            [AdminController::class, 'deleteRoom']);
    Route::get('/reservations',             [AdminController::class, 'reservations']);
    Route::put('/reservations/{id}',        [AdminController::class, 'updateReservation']);
    Route::get('/users',                    [AdminController::class, 'users']);
});
Route::post('/payment/onsite/confirm', [PaymentController::class, 'confirmOnsite']);
