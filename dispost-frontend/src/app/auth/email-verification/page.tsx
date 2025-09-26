"use client";

import { useEffect, useState, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Mail, CheckCircle, Clock, RefreshCw, ArrowLeft, Loader2, AlertCircle } from 'lucide-react';
import Link from 'next/link';

function EmailVerificationContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [email, setEmail] = useState('');
  const [isResending, setIsResending] = useState(false);
  const [resendMessage, setResendMessage] = useState('');
  const [isVerifying, setIsVerifying] = useState(false);
  const [verificationStatus, setVerificationStatus] = useState<'pending' | 'success' | 'error'>('pending');
  const [verificationMessage, setVerificationMessage] = useState('');
  const [resendCountdown, setResendCountdown] = useState(0);
  const [initialSendTime, setInitialSendTime] = useState<number | null>(null);

  useEffect(() => {
    // Get email from URL params if available
    const emailParam = searchParams.get('email');
    if (emailParam) {
      setEmail(emailParam);
      // Set initial send time when email is provided (from login/register redirect)
      setInitialSendTime(Date.now());
      setResendCountdown(30); // 30 seconds initial countdown
    }

    // Check if this is a verification callback from backend redirect
    const status = searchParams.get('status');
    const message = searchParams.get('message');
    
    if (status && message) {
      if (status === 'success') {
        setVerificationStatus('success');
        setVerificationMessage(decodeURIComponent(message));
        
        // Redirect to login page after 3 seconds
        setTimeout(() => {
          router.push('/login?verified=true');
        }, 3000);
      } else if (status === 'error') {
        setVerificationStatus('error');
        setVerificationMessage(decodeURIComponent(message));
      }
    }

    // Check if this is a direct email verification link
    const verify = searchParams.get('verify');
    const verificationId = searchParams.get('id');
    const verificationHash = searchParams.get('hash');
    const expires = searchParams.get('expires');
    const signature = searchParams.get('signature');
    
    if (verify === 'true' && verificationId && verificationHash && expires && signature) {
      handleDirectEmailVerification(verificationId, verificationHash, expires, signature);
    }
    // Legacy: Check if this is a verification callback (direct API call - fallback)
    else if (verificationId && verificationHash && !status && !verify) {
      handleEmailVerification(verificationId, verificationHash);
    }
  }, [searchParams]);

  // Countdown timer effect
  useEffect(() => {
    if (resendCountdown > 0) {
      const timer = setTimeout(() => {
        setResendCountdown(resendCountdown - 1);
      }, 1000);
      return () => clearTimeout(timer);
    }
  }, [resendCountdown]);

  const handleDirectEmailVerification = async (id: string, hash: string, expires: string, signature: string) => {
    setIsVerifying(true);
    
    try {
      // Build the backend verification URL with all parameters
      const backendUrl = `${process.env.NEXT_PUBLIC_API_URL}/v1/auth/email/verify/${id}/${hash}?expires=${expires}&signature=${signature}`;
      
      const response = await fetch(backendUrl, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
        },
        redirect: 'manual' // Don't follow redirects automatically
      });

      if (response.type === 'opaqueredirect' || response.status === 302) {
        // Backend tried to redirect, which means verification was successful
        setVerificationStatus('success');
        setVerificationMessage('Your email has been successfully verified!');
        
        // Redirect to login page after 3 seconds
        setTimeout(() => {
          router.push('/login?verified=true');
        }, 3000);
      } else if (response.ok) {
        // Check if response is JSON
        const contentType = response.headers.get('content-type');
        if (contentType && contentType.includes('application/json')) {
          const data = await response.json();
          if (data.success) {
            setVerificationStatus('success');
            setVerificationMessage(data.message || 'Your email has been successfully verified!');
            
            setTimeout(() => {
              router.push('/login?verified=true');
            }, 3000);
          } else {
            setVerificationStatus('error');
            setVerificationMessage(data.message || 'Email verification failed.');
          }
        } else {
          // Likely a redirect response, treat as success
          setVerificationStatus('success');
          setVerificationMessage('Your email has been successfully verified!');
          
          setTimeout(() => {
            router.push('/login?verified=true');
          }, 3000);
        }
      } else {
        setVerificationStatus('error');
        setVerificationMessage('Email verification failed. The link may be invalid or expired.');
      }
    } catch (error) {
      console.error('Email verification error:', error);
      setVerificationStatus('error');
      setVerificationMessage('An error occurred during verification. Please try again.');
    } finally {
      setIsVerifying(false);
    }
  };

  const handleEmailVerification = async (id: string, hash: string) => {
    setIsVerifying(true);
    
    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/v1/auth/email/verify/${id}/${hash}`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
        },
      });

      const data = await response.json();

      if (data.success) {
        setVerificationStatus('success');
        setVerificationMessage(data.message || 'Your email has been successfully verified!');
        
        // Redirect to login page after 3 seconds
        setTimeout(() => {
          router.push('/login?verified=true');
        }, 3000);
      } else {
        setVerificationStatus('error');
        setVerificationMessage(data.message || 'Email verification failed. The link may be invalid or expired.');
      }
    } catch (error) {
      console.error('Email verification error:', error);
      setVerificationStatus('error');
      setVerificationMessage('An error occurred during verification. Please try again.');
    } finally {
      setIsVerifying(false);
    }
  };

  const handleResendEmail = async () => {
    if (!email) return;
    
    setIsResending(true);
    setResendMessage('');

    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/v1/auth/email/resend`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
        },
        body: JSON.stringify({ email }),
      });

      const data = await response.json();

      if (data.success) {
        setResendMessage('Verification email sent successfully! Please check your inbox.');
        setResendCountdown(60); // 60 seconds countdown after resend
      } else {
        setResendMessage(data.message || 'Failed to resend email. Please try again.');
      }
    } catch (error) {
      setResendMessage('Network error. Please check your connection and try again.');
    } finally {
      setIsResending(false);
    }
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <Card className="border-border/40">
          <CardHeader className="text-center">
            <div className="flex justify-center mb-4">
              <div className="bg-blue-500/10 p-3 rounded-full">
                <Mail className="size-8 text-blue-500" />
              </div>
            </div>
            <CardTitle className="text-2xl font-bold">Check Your Email</CardTitle>
            <p className="text-muted-foreground mt-2">
              We've sent a verification link to your email address
            </p>
          </CardHeader>
          
          <CardContent className="space-y-6">
            {/* Verification Status */}
            {isVerifying && (
              <Alert>
                <Loader2 className="h-4 w-4 animate-spin" />
                <AlertDescription>
                  Verifying your email address...
                </AlertDescription>
              </Alert>
            )}
            
            {verificationStatus === 'success' && (
              <Alert className="border-green-200 bg-green-50 dark:border-green-800 dark:bg-green-950/20">
                <CheckCircle className="h-4 w-4 text-green-600 dark:text-green-400" />
                <AlertDescription className="text-green-800 dark:text-green-200">
                  {verificationMessage}
                  <br />
                  <span className="text-sm text-green-600 dark:text-green-400">
                    Redirecting to login page in 3 seconds...
                  </span>
                </AlertDescription>
              </Alert>
            )}
            
            {verificationStatus === 'error' && (
              <Alert className="border-red-200 bg-red-50 dark:border-red-800 dark:bg-red-950/20">
                <AlertCircle className="h-4 w-4 text-red-600 dark:text-red-400" />
                <AlertDescription className="text-red-800 dark:text-red-200">
                  {verificationMessage}
                </AlertDescription>
              </Alert>
            )}

            {/* Email Display */}
            {email && (
              <div className="bg-muted/50 p-3 rounded-lg text-center">
                <p className="text-sm text-muted-foreground mb-1">Email sent to:</p>
                <p className="font-medium text-sm break-all">{email}</p>
              </div>
            )}

            {/* Server Delay Warning */}
            {initialSendTime && (
              <Alert className="border-amber-200 bg-amber-50 dark:border-amber-800 dark:bg-amber-950/20">
                <Clock className="h-4 w-4 text-amber-600 dark:text-amber-400" />
                <AlertDescription className="text-amber-800 dark:text-amber-200">
                  <div className="space-y-1">
                    <p className="font-medium text-sm">Email delivery may take a few minutes</p>
                    <p className="text-xs">
                      Our server might be processing multiple requests. If you don't receive the email within 5-30 minutes, please try the resend button below.
                    </p>
                  </div>
                </AlertDescription>
              </Alert>
            )}

            {/* Instructions */}
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <div className="bg-green-500/10 p-1 rounded-full mt-0.5">
                  <CheckCircle className="size-4 text-green-500" />
                </div>
                <div>
                  <h3 className="font-medium text-sm">Check your inbox</h3>
                  <p className="text-xs text-muted-foreground">
                    Look for an email from DisPost with the subject "Verify Your Email Address"
                  </p>
                </div>
              </div>
              
              <div className="flex items-start gap-3">
                <div className="bg-blue-500/10 p-1 rounded-full mt-0.5">
                  <Clock className="size-4 text-blue-500" />
                </div>
                <div>
                  <h3 className="font-medium text-sm">Click the verification link</h3>
                  <p className="text-xs text-muted-foreground">
                    The link will be valid for 60 minutes from when it was sent
                  </p>
                </div>
              </div>
            </div>

            {/* Resend Email Section */}
            <div className="border-t pt-6">
              <p className="text-sm text-muted-foreground mb-3 text-center">
                Didn't receive the email?
              </p>
              
              <div className="space-y-3">
                {!email && (
                  <Input
                    type="email"
                    placeholder="Enter your email address"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="text-sm"
                  />
                )}
                
                <Button 
                  onClick={handleResendEmail}
                  disabled={!email || isResending || resendCountdown > 0}
                  variant="outline"
                  className="w-full"
                >
                  {isResending ? (
                    <>
                      <RefreshCw className="size-4 mr-2 animate-spin" />
                      Sending...
                    </>
                  ) : resendCountdown > 0 ? (
                    <>
                      <Clock className="size-4 mr-2" />
                      Resend in {resendCountdown}s
                    </>
                  ) : (
                    <>
                      <Mail className="size-4 mr-2" />
                      Resend Verification Email
                    </>
                  )}
                </Button>
                
                {resendMessage && (
                  <p className={`text-xs text-center ${
                    resendMessage.includes('successfully') 
                      ? 'text-green-600' 
                      : 'text-red-600'
                  }`}>
                    {resendMessage}
                  </p>
                )}
                
                {/* Additional help text */}
                <div className="text-xs text-muted-foreground text-center space-y-1">
                  <p>💡 <strong>Tips:</strong></p>
                  <p>• Check your spam/junk folder</p>
                  <p>• Make sure your email address is correct</p>
                  <p>• Server processing can take 5-30 minutes during peak hours</p>
                </div>
              </div>
            </div>

            {/* Footer Actions */}
            <div className="border-t pt-6 space-y-3">
              <p className="text-xs text-muted-foreground text-center">
                Already verified your email?
              </p>
              
              <div className="space-y-2">
                <Button asChild className="w-full">
                  <Link href="/login">
                    Continue to Login
                  </Link>
                </Button>
                
                <Button variant="ghost" asChild className="w-full text-sm">
                  <Link href="/register">
                    <ArrowLeft className="size-4 mr-2" />
                    Back to Register
                  </Link>
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

// Loading component
function EmailVerificationLoading() {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <Card className="border-border/40">
          <CardHeader className="text-center">
            <div className="flex justify-center mb-4">
              <div className="bg-blue-500/10 p-3 rounded-full">
                <Mail className="size-8 text-blue-500" />
              </div>
            </div>
            <CardTitle className="text-2xl font-bold">Loading...</CardTitle>
          </CardHeader>
        </Card>
      </div>
    </div>
  );
}

export default function EmailVerificationPage() {
  return (
    <Suspense fallback={<EmailVerificationLoading />}>
      <EmailVerificationContent />
    </Suspense>
  );
}
