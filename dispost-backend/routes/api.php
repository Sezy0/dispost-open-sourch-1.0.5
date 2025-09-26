<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\AuthController;
use App\Http\Controllers\StatsController;

// Public routes (no authentication required)
Route::prefix('v1')->group(function () {
    // Authentication routes
    Route::post('/auth/login', [AuthController::class, 'login']);
    Route::post('/auth/register', [AuthController::class, 'register']);
    Route::post('/auth/register/discord', [AuthController::class, 'registerDiscord']);
    Route::post('/auth/discord/callback', [AuthController::class, 'discordCallback']);
    
    // Email verification routes
    Route::get('/auth/email/verify/{id}/{hash}', [AuthController::class, 'verifyEmail'])
        ->middleware(['signed', 'throttle:6,1'])
        ->name('verification.verify');
    Route::post('/auth/email/resend', [AuthController::class, 'resendEmailVerification'])
        ->middleware('throttle:6,1')
        ->name('verification.resend');
    
    // Password reset routes
    Route::post('/auth/password/forgot', [AuthController::class, 'forgotPassword'])
        ->middleware('throttle:5,1')
        ->name('password.request');
    Route::post('/auth/password/reset', [AuthController::class, 'resetPassword'])
        ->middleware('throttle:5,1')
        ->name('password.update');
    
    // Public statistics
    Route::get('/stats', [StatsController::class, 'getLandingStats']);
});

// Protected routes (require authentication)
Route::middleware('auth:sanctum')->prefix('v1')->group(function () {
    // Auth management
    Route::post('/auth/logout', [AuthController::class, 'logout']);
    Route::post('/auth/refresh', [AuthController::class, 'refresh']);
    Route::post('/auth/revoke-all', [AuthController::class, 'revokeAll']);
    Route::get('/auth/me', [AuthController::class, 'me']);
    
    // Protected statistics
    Route::get('/admin/stats', [StatsController::class, 'getDetailedStats']);
    
    // User profile
    Route::get('/user', function (Request $request) {
        return $request->user();
    });
});
