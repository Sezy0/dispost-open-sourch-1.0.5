<?php

use Illuminate\Support\Facades\Route;
use Illuminate\Support\Facades\Redis;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\URL;
use App\Http\Controllers\StatsController;

Route::get('/', function () {
    // Test Redis connection
    $redisStatus = 'disconnected';
    try {
        Redis::ping();
        $redisStatus = 'connected';
    } catch (Exception $e) {
        $redisStatus = 'error: ' . $e->getMessage();
    }
    
    return response()->json([
        'message' => 'DisPost Backend API',
        'version' => '1.0.0',
        'status' => 'running',
        'services' => [
            'database' => 'connected (MySQL)',
            'redis' => $redisStatus,
            'cache' => 'redis',
            'session' => 'redis',
            'queue' => 'redis'
        ],
        'endpoints' => [
            'api' => url('/api'),
            'test-db' => url('/test-db'),
            'test-redis' => url('/test-redis')
        ]
    ]);
});

// Test database connection
Route::get('/test-db', function () {
    try {
        $database = DB::connection()->getDatabaseName();
        $tables = DB::select('SHOW TABLES');
        $tableCount = count($tables);
        
        return response()->json([
            'status' => 'success',
            'database' => $database,
            'total_tables' => $tableCount,
            'tables' => collect($tables)->pluck('Tables_in_' . $database)->toArray()
        ]);
    } catch (Exception $e) {
        return response()->json([
            'status' => 'error',
            'message' => $e->getMessage()
        ], 500);
    }
});

// Test Redis connection
Route::get('/test-redis', function () {
    try {
        // Test Redis connection
        Redis::ping();
        
        // Test cache
        $cacheKey = 'test_' . time();
        Cache::put($cacheKey, 'Hello from Redis Cache!', 60);
        $cacheValue = Cache::get($cacheKey);
        
        // Test session
        session(['redis_test' => 'Hello from Redis Session!']);
        $sessionValue = session('redis_test');
        
        // Test direct Redis operations
        $redisKey = 'direct_' . time();
        Redis::setex($redisKey, 300, 'Direct Redis operation');
        $redisValue = Redis::get($redisKey);
        
        return response()->json([
            'status' => 'success',
            'redis_ping' => 'PONG',
            'cache_test' => $cacheValue,
            'session_test' => $sessionValue,
            'direct_redis_test' => $redisValue,
            'message' => 'All Redis operations working!'
        ]);
    } catch (Exception $e) {
        return response()->json([
            'status' => 'error',
            'message' => $e->getMessage()
        ], 500);
    }
});

// API Routes for Statistics
Route::prefix('api')->group(function () {
    // Public endpoint for landing page statistics
    Route::get('/stats', [StatsController::class, 'getLandingStats']);
    
    // Protected endpoint for detailed admin statistics
    Route::get('/admin/stats', [StatsController::class, 'getDetailedStats']);
});

// Development helper for email verification testing
if (app()->environment('local')) {
    Route::get('/dev/email-verification/{email}', function ($email) {
        $user = \App\Models\User::where('email', $email)->first();
        
        if (!$user) {
            return response()->json([
                'error' => 'User not found'
            ], 404);
        }
        
        // Generate verification URL
        $verificationUrl = URL::temporarySignedRoute(
            'verification.verify',
            now()->addMinutes(60),
            [
                'id' => $user->id,
                'hash' => sha1($user->getEmailForVerification()),
            ]
        );
        
        // Convert to frontend URL
        $frontendUrl = str_replace(
            'http://127.0.0.1:8000/api/v1/auth/email/verify',
            'http://localhost:3000/auth/email-verification?id=' . $user->id . '&hash=' . sha1($user->getEmailForVerification()),
            $verificationUrl
        );
        
        return response()->json([
            'user' => $user->email,
            'verification_link' => $frontendUrl,
            'instructions' => 'Click the verification_link to verify your email'
        ]);
    });
}
