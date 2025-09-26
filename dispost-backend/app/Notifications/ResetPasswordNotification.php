<?php

namespace App\Notifications;

use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Notifications\Messages\MailMessage;
use Illuminate\Notifications\Notification;

class ResetPasswordNotification extends Notification
{
    use Queueable;

    /**
     * The password reset token.
     */
    public $token;

    /**
     * Create a new notification instance.
     */
    public function __construct($token)
    {
        $this->token = $token;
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
        $resetUrl = $this->resetUrl($notifiable);
        
        return (new MailMessage)
            ->subject('Reset Your Password - DisPost')
            ->greeting('Hello ' . $notifiable->username . '!')
            ->line('You are receiving this email because we received a password reset request for your account.')
            ->line('Your account details:')
            ->line('• Username: ' . $notifiable->username)
            ->line('• Email: ' . $notifiable->email)
            ->line('• User ID: ' . $notifiable->user_id)
            ->action('Reset Password', $resetUrl)
            ->line('This password reset link will expire in 60 minutes.')
            ->line('If you did not request a password reset, no further action is required.')
            ->salutation("Thanks,\nThe DisPost Team");
    }

    /**
     * Get the password reset URL for the given notifiable.
     */
    protected function resetUrl($notifiable)
    {
        $frontendUrl = env('FRONTEND_URL', 'http://localhost:3000');
        
        return $frontendUrl . '/reset-password?token=' . $this->token . '&email=' . urlencode($notifiable->email);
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
