<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Str;
use Illuminate\Validation\ValidationException;
use Illuminate\Auth\Events\Verified;
use Illuminate\Foundation\Auth\EmailVerificationRequest;
use App\Models\User;
use App\Rules\AlphanumericUsername;
use App\Notifications\ResetPasswordNotification;
use Illuminate\Support\Facades\DB;
use Carbon\Carbon;

class AuthController extends Controller
{
    /**
     * User login with Sanctum token
     */
    public function login(Request $request)
    {
        $request->validate([
            'username' => 'required|string',
            'password' => 'required|string',
        ]);

        // Find user by username or email
        $user = User::where('username', $request->username)
                   ->orWhere('email', $request->username)
                   ->first();

        if (!$user || !Hash::check($request->password, $user->password)) {
            return response()->json([
                'success' => false,
                'message' => 'Invalid credentials'
            ], 401);
        }

        // Check if user is suspended
        if ($user->is_suspend) {
            return response()->json([
                'success' => false,
                'message' => 'Account is suspended'
            ], 403);
        }

        // Check if email is verified
        if (is_null($user->email_verified_at)) {
            return response()->json([
                'success' => false,
                'message' => 'Email not verified',
                'action' => 'email_verification_required',
                'data' => [
                    'email' => $user->email
                ]
            ], 403);
        }

        // Create token
        $token = $user->createToken('DisPost-API')->plainTextToken;

        return response()->json([
            'success' => true,
            'data' => [
                'user' => [
                    'id' => $user->id,
                    'user_id' => $user->user_id,
                    'username' => $user->username,
                    'role' => $user->role,
                    'max_config' => $user->max_config,
                    'expired_plan' => $user->expired_plan,
                ],
                'token' => $token,
                'token_type' => 'Bearer'
            ],
            'message' => 'Login successful'
        ]);
    }

    /**
     * User logout (revoke token)
     */
    public function logout(Request $request)
    {
        $request->user()->currentAccessToken()->delete();

        return response()->json([
            'success' => true,
            'message' => 'Logout successful'
        ]);
    }

    /**
     * Get authenticated user profile
     */
    public function me(Request $request)
    {
        $user = $request->user();

        return response()->json([
            'success' => true,
            'data' => [
                'user' => [
                    'id' => $user->id,
                    'user_id' => $user->user_id,
                    'username' => $user->username,
                    'role' => $user->role,
                    'max_config' => $user->max_config,
                    'expired_plan' => $user->expired_plan,
                    'registration_date' => $user->registration_date,
                    'is_suspend' => $user->is_suspend,
                ]
            ]
        ]);
    }

    /**
     * User registration
     */
    public function register(Request $request)
    {
        $request->validate([
            'username' => ['required', 'string', 'unique:users,username', 'max:50', new AlphanumericUsername],
            'email' => 'required|email|unique:users,email|max:255',
            'password' => ['required', 'string', 'min:6', 'regex:/^\S+$/'],
        ], [
            'password.regex' => 'Password cannot contain spaces.',
        ]);

        // Generate unique user_id (5 digits)
        do {
            $userId = str_pad(mt_rand(10000, 99999), 5, '0', STR_PAD_LEFT);
        } while (User::where('user_id', $userId)->exists());

        $user = User::create([
            'user_id' => $userId,
            'username' => $request->username,
            'email' => $request->email,
            'password' => Hash::make($request->password),
            'role' => 'user',
            'max_config' => 1,
            'registration_ip' => $request->ip(),
            'registration_date' => now(),
            'is_suspend' => 0,
        ]);

        // Send email verification notification
        try {
            $user->sendEmailVerificationNotification();
        } catch (\Exception $e) {
            Log::error('Failed to send email verification: ' . $e->getMessage());
            // Don't fail registration if email fails
        }

        return response()->json([
            'success' => true,
            'data' => [
                'user' => [
                    'id' => $user->id,
                    'user_id' => $user->user_id,
                    'username' => $user->username,
                    'email' => $user->email,
                    'role' => $user->role,
                    'email_verified' => false,
                ],
            ],
            'message' => 'Registration successful. Please check your email to verify your account.'
        ], 201);
    }

    /**
     * Discord OAuth registration
     */
    public function registerDiscord(Request $request)
    {
        $request->validate([
            'username' => ['required', 'string', 'unique:users,username', 'max:50', new AlphanumericUsername],
            'email' => 'required|email|unique:users,email|max:255',
            'discord_id' => 'required|string|unique:users,discord_id|max:30',
            'discord_avatar' => 'required|string',
        ]);

        // Generate unique user_id (5 digits)
        do {
            $userId = str_pad(mt_rand(10000, 99999), 5, '0', STR_PAD_LEFT);
        } while (User::where('user_id', $userId)->exists());

        $user = User::create([
            'user_id' => $userId,
            'username' => $request->username,
            'email' => $request->email,
            'discord_id' => $request->discord_id,
            'discord_avatar' => $request->discord_avatar,
            'password' => Hash::make(Str::random(32)), // Random password for Discord users
            'role' => 'user',
            'max_config' => 1,
            'registration_ip' => $request->ip(),
            'registration_date' => now(),
            'is_suspend' => 0,
        ]);

        $token = $user->createToken('DisPost-API')->plainTextToken;

        return response()->json([
            'success' => true,
            'data' => [
                'user' => [
                    'id' => $user->id,
                    'user_id' => $user->user_id,
                    'username' => $user->username,
                    'role' => $user->role,
                    'discord_id' => $user->discord_id,
                    'discord_avatar' => $user->discord_avatar,
                ],
                'token' => $token,
                'token_type' => 'Bearer'
            ],
            'message' => 'Discord registration successful'
        ], 201);
    }

    /**
     * Discord OAuth callback handler
     */
    public function discordCallback(Request $request)
    {
        $request->validate([
            'code' => 'required|string',
        ]);

        try {
            // Exchange authorization code for access token
            $tokenResponse = $this->getDiscordAccessToken($request->code);
            
            if (!$tokenResponse) {
                return response()->json([
                    'success' => false,
                    'message' => 'Failed to get Discord access token'
                ], 400);
            }

            // Get user data from Discord API
            $discordUser = $this->getDiscordUser($tokenResponse['access_token']);
            
            if (!$discordUser) {
                return response()->json([
                    'success' => false,
                    'message' => 'Failed to get Discord user data'
                ], 400);
            }

            // Check if user already exists (by discord_id)
            $existingUser = User::where('discord_id', $discordUser['id'])->first();
            
            if ($existingUser) {
                // User exists - LOGIN
                if ($existingUser->is_suspend) {
                    return response()->json([
                        'success' => false,
                        'message' => 'Account is suspended'
                    ], 403);
                }

                $token = $existingUser->createToken('DisPost-API')->plainTextToken;

                return response()->json([
                    'success' => true,
                    'action' => 'login',
                    'data' => [
                        'user' => [
                            'id' => $existingUser->id,
                            'user_id' => $existingUser->user_id,
                            'username' => $existingUser->username,
                            'role' => $existingUser->role,
                            'discord_id' => $existingUser->discord_id,
                            'discord_avatar' => $existingUser->discord_avatar,
                        ],
                        'token' => $token,
                        'token_type' => 'Bearer'
                    ],
                    'message' => 'Discord login successful'
                ]);
            } else {
                // User doesn't exist - REGISTER
                // Check if email or username already exists
                $emailExists = User::where('email', $discordUser['email'])->exists();
                $usernameExists = User::where('username', $discordUser['username'])->exists();
                
                if ($emailExists) {
                    return response()->json([
                        'success' => false,
                        'message' => 'Email already registered with another account'
                    ], 422);
                }
                
                // Clean Discord username to only alphanumeric characters
                $cleanUsername = preg_replace('/[^a-zA-Z0-9]/', '', $discordUser['username']);
                
                // If cleaned username is empty or too short, use default
                if (empty($cleanUsername) || strlen($cleanUsername) < 3) {
                    $cleanUsername = 'user' . mt_rand(1000, 9999);
                }
                
                // If username exists, generate a unique one
                $username = $cleanUsername;
                $usernameExists = User::where('username', $username)->exists();
                if ($usernameExists) {
                    $counter = 1;
                    do {
                        $username = $cleanUsername . $counter;
                        $counter++;
                    } while (User::where('username', $username)->exists());
                }

                // Generate unique user_id (5 digits)
                do {
                    $userId = str_pad(mt_rand(10000, 99999), 5, '0', STR_PAD_LEFT);
                } while (User::where('user_id', $userId)->exists());

                // Create new user
                $newUser = User::create([
                    'user_id' => $userId,
                    'username' => $username,
                    'email' => $discordUser['email'],
                    'discord_id' => $discordUser['id'],
                    'discord_avatar' => $this->getDiscordAvatarUrl($discordUser),
                    'password' => Hash::make(Str::random(32)), // Random password
                    'role' => 'user',
                    'max_config' => 1,
                    'registration_ip' => $request->ip(),
                    'registration_date' => now(),
                    'is_suspend' => 0,
                ]);

                $token = $newUser->createToken('DisPost-API')->plainTextToken;

                return response()->json([
                    'success' => true,
                    'action' => 'register',
                    'data' => [
                        'user' => [
                            'id' => $newUser->id,
                            'user_id' => $newUser->user_id,
                            'username' => $newUser->username,
                            'role' => $newUser->role,
                            'discord_id' => $newUser->discord_id,
                            'discord_avatar' => $newUser->discord_avatar,
                        ],
                        'token' => $token,
                        'token_type' => 'Bearer'
                    ],
                    'message' => 'Discord registration successful'
                ]);
            }
        } catch (\Exception $e) {
            Log::error('Discord OAuth error: ' . $e->getMessage());
            
            return response()->json([
                'success' => false,
                'message' => 'Discord authentication failed'
            ], 500);
        }
    }

    /**
     * Exchange authorization code for access token
     */
    private function getDiscordAccessToken($code)
    {
        $response = Http::withOptions([
            'verify' => false, // Disable SSL verification for development
        ])->asForm()->post('https://discord.com/api/oauth2/token', [
            'client_id' => env('DISCORD_CLIENT_ID'),
            'client_secret' => env('DISCORD_CLIENT_SECRET'),
            'grant_type' => 'authorization_code',
            'code' => $code,
            'redirect_uri' => env('DISCORD_REDIRECT_URI'),
        ]);

        if ($response->successful()) {
            return $response->json();
        }

        return null;
    }

    /**
     * Get Discord user data
     */
    private function getDiscordUser($accessToken)
    {
        $response = Http::withOptions([
            'verify' => false, // Disable SSL verification for development
        ])->withHeaders([
            'Authorization' => 'Bearer ' . $accessToken,
        ])->get('https://discord.com/api/users/@me');

        if ($response->successful()) {
            return $response->json();
        }

        return null;
    }

    /**
     * Get Discord avatar URL
     */
    private function getDiscordAvatarUrl($discordUser)
    {
        if ($discordUser['avatar']) {
            return "https://cdn.discordapp.com/avatars/{$discordUser['id']}/{$discordUser['avatar']}.png";
        }
        
        // Default Discord avatar
        $discriminator = $discordUser['discriminator'] ?? '0000';
        $defaultAvatarNumber = intval($discriminator) % 5;
        return "https://cdn.discordapp.com/embed/avatars/{$defaultAvatarNumber}.png";
    }

    /**
     * Refresh token (revoke current, create new)
     */
    public function refresh(Request $request)
    {
        $user = $request->user();
        
        // Revoke current token
        $request->user()->currentAccessToken()->delete();
        
        // Create new token
        $token = $user->createToken('DisPost-API')->plainTextToken;

        return response()->json([
            'success' => true,
            'data' => [
                'token' => $token,
                'token_type' => 'Bearer'
            ],
            'message' => 'Token refreshed successfully'
        ]);
    }

    /**
     * Revoke all tokens for user
     */
    public function revokeAll(Request $request)
    {
        $request->user()->tokens()->delete();

        return response()->json([
            'success' => true,
            'message' => 'All tokens revoked successfully'
        ]);
    }

    /**
     * Discord OAuth login (for existing users)
     */
    public function loginDiscord(Request $request)
    {
        $request->validate([
            'discord_id' => 'required|string|max:30',
        ]);

        // Find user by discord_id
        $user = User::where('discord_id', $request->discord_id)->first();

        if (!$user) {
            return response()->json([
                'success' => false,
                'message' => 'User not found. Please register first.'
            ], 404);
        }

        // Check if user is suspended
        if ($user->is_suspend) {
            return response()->json([
                'success' => false,
                'message' => 'Account is suspended'
            ], 403);
        }

        // Create token
        $token = $user->createToken('DisPost-API')->plainTextToken;

        return response()->json([
            'success' => true,
            'data' => [
                'user' => [
                    'id' => $user->id,
                    'user_id' => $user->user_id,
                    'username' => $user->username,
                    'role' => $user->role,
                    'max_config' => $user->max_config,
                    'expired_plan' => $user->expired_plan,
                    'discord_id' => $user->discord_id,
                    'discord_avatar' => $user->discord_avatar,
                ],
                'token' => $token,
                'token_type' => 'Bearer'
            ],
            'message' => 'Discord login successful'
        ]);
    }

    /**
     * Verify email address
     */
    public function verifyEmail(Request $request)
    {
        $user = User::find($request->route('id'));
        $frontendUrl = env('FRONTEND_URL', 'http://localhost:3000');
        
        if (!$user) {
            // Redirect to frontend with error
            return redirect($frontendUrl . '/auth/email-verification?status=error&message=' . urlencode('User not found'));
        }
        
        if (!hash_equals((string) $request->route('hash'), sha1($user->getEmailForVerification()))) {
            // Redirect to frontend with error
            return redirect($frontendUrl . '/auth/email-verification?status=error&message=' . urlencode('Invalid verification link'));
        }
        
        if ($user->hasVerifiedEmail()) {
            // Redirect to frontend with already verified status
            return redirect($frontendUrl . '/auth/email-verification?status=success&message=' . urlencode('Email already verified'));
        }
        
        if ($user->markEmailAsVerified()) {
            event(new Verified($user));
        }
        
        // Redirect to frontend with success
        return redirect($frontendUrl . '/auth/email-verification?status=success&message=' . urlencode('Email successfully verified. You can now login to your account.'));
    }

    /**
     * Resend email verification
     */
    public function resendEmailVerification(Request $request)
    {
        $request->validate([
            'email' => 'required|email|exists:users,email'
        ]);
        
        $user = User::where('email', $request->email)->first();
        
        if (!$user) {
            return response()->json([
                'success' => false,
                'message' => 'User not found'
            ], 404);
        }
        
        if ($user->hasVerifiedEmail()) {
            return response()->json([
                'success' => false,
                'message' => 'Email is already verified'
            ], 400);
        }
        
        try {
            $user->sendEmailVerificationNotification();
            
            return response()->json([
                'success' => true,
                'message' => 'Verification email sent successfully'
            ]);
        } catch (\Exception $e) {
            Log::error('Failed to resend email verification: ' . $e->getMessage());
            
            return response()->json([
                'success' => false,
                'message' => 'Failed to send verification email. Please try again later.'
            ], 500);
        }
    }

    /**
     * Send password reset link
     */
    public function forgotPassword(Request $request)
    {
        $request->validate([
            'email' => 'required|email|exists:users,email'
        ]);
        
        $user = User::where('email', $request->email)->first();
        
        if (!$user) {
            return response()->json([
                'success' => false,
                'message' => 'User not found'
            ], 404);
        }
        
        // Generate reset token
        $token = Str::random(64);
        
        // Delete existing tokens for this email
        DB::table('password_reset_tokens')
            ->where('email', $request->email)
            ->delete();
        
        // Create new reset token
        DB::table('password_reset_tokens')->insert([
            'email' => $request->email,
            'token' => Hash::make($token),
            'created_at' => Carbon::now()
        ]);
        
        try {
            // Send password reset notification
            $user->notify(new ResetPasswordNotification($token));
            
            return response()->json([
                'success' => true,
                'message' => 'Password reset link sent successfully'
            ]);
        } catch (\Exception $e) {
            Log::error('Failed to send password reset email: ' . $e->getMessage());
            
            return response()->json([
                'success' => false,
                'message' => 'Failed to send password reset email. Please try again later.'
            ], 500);
        }
    }
    
    /**
     * Reset password
     */
    public function resetPassword(Request $request)
    {
        $request->validate([
            'token' => 'required|string',
            'email' => 'required|email|exists:users,email',
            'password' => ['required', 'string', 'min:6', 'confirmed', 'regex:/^\S+$/'],
        ], [
            'password.regex' => 'Password cannot contain spaces.',
        ]);
        
        // Find the reset token
        $resetRecord = DB::table('password_reset_tokens')
            ->where('email', $request->email)
            ->first();
        
        if (!$resetRecord) {
            return response()->json([
                'success' => false,
                'message' => 'Invalid or expired reset token'
            ], 400);
        }
        
        // Check if token matches
        if (!Hash::check($request->token, $resetRecord->token)) {
            return response()->json([
                'success' => false,
                'message' => 'Invalid reset token'
            ], 400);
        }
        
        // Check if token is expired (60 minutes)
        if (Carbon::parse($resetRecord->created_at)->addMinutes(60)->isPast()) {
            // Delete expired token
            DB::table('password_reset_tokens')
                ->where('email', $request->email)
                ->delete();
                
            return response()->json([
                'success' => false,
                'message' => 'Reset token has expired. Please request a new one.'
            ], 400);
        }
        
        // Update user password
        $user = User::where('email', $request->email)->first();
        $user->password = Hash::make($request->password);
        $user->save();
        
        // Delete the reset token
        DB::table('password_reset_tokens')
            ->where('email', $request->email)
            ->delete();
        
        return response()->json([
            'success' => true,
            'message' => 'Password has been reset successfully'
        ]);
    }
}
