<?php

namespace App\Notifications;

use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Notifications\Messages\MailMessage;
use Illuminate\Notifications\Notification;
use Illuminate\Support\Facades\URL;
use Illuminate\Support\Carbon;

class CustomEmailVerification extends Notification
{
    use Queueable;

    /**
     * Create a new notification instance.
     */
    public function __construct()
    {
        //
    }

    /**
     * Get the notification's delivery channels.
     *
     * @return array<int, string>
     */
    public function via(object $notifiable): array
    {
        return ['mail'];
    }

    /**
     * Get the mail representation of the notification.
     */
    public function toMail(object $notifiable): MailMessage
    {
        $verificationUrl = $this->verificationUrl($notifiable);
        
        return (new MailMessage)
            ->subject('Verify Your Email Address - DisPost')
            ->greeting('Hello ' . $notifiable->username . '!')
            ->line('Welcome to DisPost! Please verify your email address to complete your registration.')
            ->line('Your account has been created successfully with the following details:')
            ->line('• Username: ' . $notifiable->username)
            ->line('• Email: ' . $notifiable->email)
            ->line('• User ID: ' . $notifiable->user_id)
            ->action('Verify Email Address', $verificationUrl)
            ->line('This verification link will expire in 60 minutes.')
            ->line('If you did not create an account with DisPost, no further action is required.')
            ->salutation("Thanks,\nThe DisPost Team");
    }

    /**
     * Get the verification URL for the given notifiable.
     */
    protected function verificationUrl($notifiable)
    {
        // Generate backend API URL first
        $backendUrl = URL::temporarySignedRoute(
            'verification.verify',
            Carbon::now()->addMinutes(60),
            [
                'id' => $notifiable->getKey(),
                'hash' => sha1($notifiable->getEmailForVerification()),
            ]
        );
        
        // Convert to frontend URL using existing static route with query parameters
        $frontendUrl = env('FRONTEND_URL', 'http://localhost:3000');
        
        // Extract the verification parameters
        $params = parse_url($backendUrl, PHP_URL_QUERY);
        
        // Create frontend verification URL using existing page with all parameters
        return $frontendUrl . '/auth/email-verification?verify=true&id=' . $notifiable->getKey() . '&hash=' . sha1($notifiable->getEmailForVerification()) . '&' . $params;
    }

    /**
     * Get the array representation of the notification.
     *
     * @return array<string, mixed>
     */
    public function toArray(object $notifiable): array
    {
        return [
            //
        ];
    }
}
