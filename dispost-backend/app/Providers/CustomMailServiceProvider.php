<?php

namespace App\Providers;

use Illuminate\Mail\MailServiceProvider;
use Illuminate\Mail\TransportManager;
use Symfony\Component\Mailer\Transport\Smtp\EsmtpTransport;
use Symfony\Component\Mailer\Transport\Smtp\Stream\SocketStream;

class CustomMailServiceProvider extends MailServiceProvider
{
    /**
     * Register the Swift Mailer instance.
     *
     * @return void
     */
    protected function registerSwiftMailer()
    {
        $this->app->singleton('swift.mailer', function ($app) {
            return new \Swift_Mailer($this->createTransport($app['config']['mail']));
        });
    }

    /**
     * Create transport instance.
     */
    protected function createTransport($config)
    {
        $transport = new \Swift_SmtpTransport(
            $config['host'],
            $config['port'],
            $config['encryption']
        );

        if (isset($config['username'])) {
            $transport->setUsername($config['username']);
        }

        if (isset($config['password'])) {
            $transport->setPassword($config['password']);
        }

        // Disable SSL verification
        $transport->setStreamOptions([
            'ssl' => [
                'verify_peer' => false,
                'verify_peer_name' => false,
                'allow_self_signed' => true,
            ]
        ]);

        return $transport;
    }
}