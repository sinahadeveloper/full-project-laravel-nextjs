<?php

use App\Http\Controllers\AuthController;
use Illuminate\Support\Facades\Route;

Route::prefix('auth')->group(function (): void {
    Route::post('/login', [AuthController::class, 'login']);
    Route::post('/logout', [AuthController::class, 'logout'])->middleware('auth:sanctum');
    Route::post('/refresh', [AuthController::class, 'refresh'])->middleware(['auth:sanctum', 'session.expiry']);
    Route::get('/session', [AuthController::class, 'session'])->middleware(['auth:sanctum', 'session.expiry']);
});

Route::middleware(['auth:sanctum', 'session.expiry'])->get('/me', [AuthController::class, 'me']);
