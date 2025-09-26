"use client";

import { useEffect, useState, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';
import authService from '@/services/auth';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Loader2, CheckCircle, XCircle, ArrowLeft } from 'lucide-react';
import Link from 'next/link';

function DiscordCallbackContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { refreshUser } = useAuth();
  
  const [status, setStatus] = useState<'loading' | 'success' | 'error'>('loading');
  const [error, setError] = useState<string>('');
  const [hasProcessed, setHasProcessed] = useState(false);

  useEffect(() => {
    // Prevent multiple calls
    if (hasProcessed) return;
    
    const handleDiscordCallback = async () => {
      const code = searchParams.get('code');
      const errorParam = searchParams.get('error');
      
      // Mark as processed immediately to prevent multiple calls
      setHasProcessed(true);

      // Check for Discord OAuth errors
      if (errorParam) {
        setStatus('error');
        setError('Discord authorization was cancelled or failed.');
        return;
      }

      if (!code) {
        setStatus('error');
        setError('No authorization code received from Discord.');
        return;
      }

      try {
        console.log('Sending Discord code to backend:', code);
        
        // Send code to backend
        const response = await authService.discordCallback(code);
        
        console.log('Backend response:', response);
        
        if (response.success) {
          // Refresh user data in context
          await refreshUser();
          
          // Redirect to dashboard immediately
          router.push('/dashboard');
          return;
        } else {
          console.error('Backend returned error:', response);
          setStatus('error');
          setError(response.message || 'Discord authentication failed.');
        }
      } catch (err: any) {
        console.error('Discord callback error:', err);
        console.error('Error details:', {
          message: err.message,
          response: err.response?.data,
          status: err.response?.status
        });
        setStatus('error');
        // Handle specific error cases
        let errorMessage = 'Discord authentication failed. Please try again.';
        
        if (err.response?.data?.message) {
          errorMessage = err.response.data.message;
        } else if (err.message) {
          errorMessage = err.message;
        }
        
        // Handle specific Discord errors
        if (errorMessage.includes('Failed to get Discord access token')) {
          errorMessage = 'Discord authorization code expired or invalid. Please try logging in again.';
        }
        
        setError(errorMessage);
      }
    };

    handleDiscordCallback();
  }, [searchParams, router, refreshUser, hasProcessed]);

  const getStatusIcon = () => {
    switch (status) {
      case 'loading':
        return <Loader2 className="size-16 text-blue-500 animate-spin" />;
      case 'success':
        return <CheckCircle className="size-16 text-green-500" />;
      case 'error':
        return <XCircle className="size-16 text-red-500" />;
      default:
        return null;
    }
  };

  const getStatusMessage = () => {
    switch (status) {
      case 'loading':
        return 'Processing Discord authentication...';
      case 'error':
        return error || 'Something went wrong during Discord authentication.';
      default:
        return 'Processing Discord authentication...';
    }
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <Card className="border-border/40">
          <CardHeader className="text-center">
            <CardTitle className="text-2xl font-bold">
              {status === 'loading' ? 'Discord Authentication' : 'Authentication Failed'}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6 text-center">
            {/* Status Icon */}
            <div className="flex justify-center">
              {getStatusIcon()}
            </div>

            {/* Status Message */}
            <p className={`text-sm ${
              status === 'success' ? 'text-green-600' : 
              status === 'error' ? 'text-red-600' : 
              'text-muted-foreground'
            }`}>
              {getStatusMessage()}
            </p>


            {/* Action Buttons */}
            {status === 'error' && (
              <div className="space-y-3">
                <Button 
                  onClick={() => router.push('/register')} 
                  className="w-full"
                >
                  <ArrowLeft className="size-4 mr-2" />
                  Back to Register
                </Button>
                
                <p className="text-xs text-muted-foreground">
                  Or try{' '}
                  <Link href="/login" className="text-primary hover:underline">
                    logging in
                  </Link>
                  {' '}if you already have an account
                </p>
              </div>
            )}

          </CardContent>
        </Card>
      </div>
    </div>
  );
}

export default function DiscordCallbackPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-background flex items-center justify-center p-4">
        <div className="w-full max-w-md">
          <Card className="border-border/40">
            <CardContent className="p-8 text-center">
              <Loader2 className="size-16 text-blue-500 animate-spin mx-auto mb-4" />
              <p className="text-muted-foreground">Loading Discord authentication...</p>
            </CardContent>
          </Card>
        </div>
      </div>
    }>
      <DiscordCallbackContent />
    </Suspense>
  );
}
