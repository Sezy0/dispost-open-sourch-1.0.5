<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Cache;
use Carbon\Carbon;

class StatsController extends Controller
{
    /**
     * Get landing page statistics
     * Returns Active Users from database, other metrics are static
     */
    public function getLandingStats()
    {
        try {
            // Get active users count directly (real number, no minimum)
            $activeUsers = DB::table('users')
                ->where('is_suspend', 0)
                ->count();

            // Get total posts managed from logs table (using highest ID)
            $postsManaged = DB::table('logs')->max('id') ?: 0;

            // Combine real-time data with static metrics
            $stats = [
                'users' => $activeUsers, // Real-time from database (no minimum)
                'posts' => $postsManaged, // Real-time from logs table
                'platforms' => 3, // Static: 3 platforms
                'uptime' => 99.9 // Static: 99.9%
            ];

            return response()->json([
                'success' => true,
                'data' => [
                    'active_users' => $stats['users'],
                    'posts_managed' => $stats['posts'],
                    'platforms' => $stats['platforms'],
                    'uptime' => $stats['uptime']
                ],
                'timestamp' => now()->toISOString()
            ]);

        } catch (\Exception $e) {
            // Return fallback data if database fails
            return response()->json([
                'success' => false,
                'data' => [
                    'active_users' => '0',
                    'posts_managed' => '0', 
                    'platforms' => 3,
                    'uptime' => 99.9
                ],
                'message' => 'Database connection failed',
                'timestamp' => now()->toISOString()
            ]);
        }
    }

    /**
     * Get detailed admin statistics (protected endpoint)
     */
    public function getDetailedStats()
    {
        try {
            $stats = [
                'users' => [
                    'total' => DB::table('users')->count(),
                    'active' => DB::table('users')->where('is_suspend', 0)->count(),
                    'suspended' => DB::table('users')->where('is_suspend', 1)->count(),
                    'admins' => DB::table('users')->where('role', 'admin')->count()
                ],
                'configs' => [
                    'total' => DB::table('configs')->count(),
                    'active' => DB::table('configs')->where('status', 'active')->count(),
                    'inactive' => DB::table('configs')->where('status', 'inactive')->count(),
                    'running' => DB::table('configs')->where('status', 'running')->count()
                ],
                'logs' => [
                    'total' => DB::table('logs')->count(),
                    'sent' => DB::table('logs')->where('status', 'sent')->count(),
                    'failed' => DB::table('logs')->where('status', 'failed')->count(),
                    'today' => DB::table('logs')
                        ->whereDate('created_at', today())
                        ->count()
                ],
                'payments' => [
                    'total' => DB::table('payments')->count(),
                    'completed' => DB::table('payments')->where('payment_status', 'completed')->count(),
                    'pending' => DB::table('payments')->where('payment_status', 'pending')->count(),
                    'failed' => DB::table('payments')->where('payment_status', 'failed')->count()
                ]
            ];

            return response()->json([
                'success' => true,
                'data' => $stats,
                'timestamp' => now()->toISOString()
            ]);

        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Failed to fetch detailed stats',
                'error' => $e->getMessage()
            ], 500);
        }
    }

    /**
     * Format numbers for display (10000 -> 10K+, 50000 -> 50K+)
     */
    private function formatNumber($number)
    {
        if ($number >= 1000000) {
            return floor($number / 1000000) . 'M+';
        } elseif ($number >= 1000) {
            return floor($number / 1000) . 'K+';
        } else {
            return $number . '+';
        }
    }
}
