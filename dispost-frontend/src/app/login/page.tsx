"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Globe, Mail, User, Lock } from "lucide-react";
import Link from "next/link";
import { useState, useEffect, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useAuth } from "@/contexts/AuthContext";
import { startDiscordAuth } from "@/utils/discord";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { CheckCircle } from "lucide-react";

// Discord Icon Component
const DiscordIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M20.222 0c1.406 0 2.54 1.137 2.607 2.475V24l-2.677-2.273-1.47-1.338-1.604-1.398.67 2.205H3.71c-1.402 0-2.54-1.065-2.54-2.476V2.48C1.17 1.142 2.31.003 3.715.003h16.5L20.222 0zm-6.118 5.683h-.03l-.202.2c2.073.6 3.076 1.537 3.076 1.537-1.336-.668-2.54-1.002-3.744-1.137-.87-.135-1.74-.064-2.475 0h-.2c-.47 0-1.47.2-2.81.735-.467.203-.735.336-.735.336s1.002-1.002 3.21-1.537l-.135-.135s-1.672-.064-3.477 1.27c0 0-1.805 3.144-1.805 7.02 0 0 1 1.74 3.743 1.806 0 0 .4-.533.805-1.002-1.54-.4-2.172-1.27-2.172-1.27s.135.06.335.2h.06c.03 0 .044.015.06.03v.006c.016.016.03.03.06.03.33.136.66.27.93.4.466.202 1.065.403 1.8.536.93.135 1.996.2 3.21 0 .6-.135 1.2-.267 1.8-.535.39-.2.87-.4 1.397-.737 0 0-.6.936-2.205 1.27.33.466.795 1 .795 1 2.744-.06 3.81-1.8 3.87-1.726 0-3.87-1.815-7.02-1.815-7.02-1.635-1.214-3.165-1.26-3.435-1.26l.056-.02zm.168 4.413c.703 0 1.27.6 1.27 1.335 0 .74-.57 1.34-1.27 1.34-.7 0-1.27-.6-1.27-1.34.002-.74.573-1.338 1.27-1.335zm-4.543 0c.7 0 1.266.6 1.266 1.335 0 .74-.57 1.34-1.27 1.34-.7 0-1.27-.6-1.27-1.34 0-.74.57-1.335 1.27-1.335z"/>
  </svg>
);

function LoginContent() {
  const { login, isLoading } = useAuth();
  const router = useRouter();
  const searchParams = useSearchParams();
  const [formData, setFormData] = useState({
    username: "",
    password: ""
  });
  const [fieldErrors, setFieldErrors] = useState<{ [key: string]: string }>({});
  const [showPasswordResetSuccess, setShowPasswordResetSuccess] = useState(false);

  useEffect(() => {
    // Check if user was redirected from successful password reset
    const passwordReset = searchParams.get('password_reset');
    if (passwordReset === 'true') {
      setShowPasswordResetSuccess(true);
      // Auto-hide after 5 seconds
      setTimeout(() => {
        setShowPasswordResetSuccess(false);
      }, 5000);
    }
  }, [searchParams]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Clear previous errors
    setFieldErrors({});
    
    // Call login from AuthContext (which will handle API call)
    const result = await login({
      username: formData.username, // This can now be username or email
      password: formData.password
    });
    
    // Handle different responses
    if (!result.success) {
      if (result.action === 'email_verification_required') {
        // Redirect to email verification page
        const email = encodeURIComponent(result.email || '');
        router.push(`/auth/email-verification?email=${email}`);
      } else {
        // Show login error
        setFieldErrors({
          username: "Invalid credentials",
          password: "Please check your password"
        });
      }
    }
  };

  const handleDiscordLogin = () => {
    // Start Discord OAuth flow (same for login and register)
    startDiscordAuth();
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="w-full max-w-md space-y-6">
        {/* Login Card */}
        <Card className="border-border/40">
          <CardHeader className="space-y-1 text-center">
            <CardTitle className="text-2xl font-bold">Sign in</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {/* Password Reset Success Alert */}
            {showPasswordResetSuccess && (
              <Alert className="border-border bg-muted/50">
                <CheckCircle className="h-4 w-4 text-green-600 dark:text-green-400" />
                <AlertDescription className="text-green-800 dark:text-green-200">
                  <div className="space-y-1">
                    <p className="font-medium">Password reset successful!</p>
                    <p className="text-sm">You can now login with your new password.</p>
                  </div>
                </AlertDescription>
              </Alert>
            )}

            {/* Discord Login */}
            <Button
              variant="outline"
              className="w-full h-12 gap-2 hover:bg-[#5865F2] hover:text-white hover:border-[#5865F2] transition-colors"
              onClick={handleDiscordLogin}
              disabled={isLoading}
            >
              <DiscordIcon className="size-5" />
              Continue with Discord
            </Button>

            {/* Divider */}
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <span className="w-full border-t" />
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-card text-muted-foreground px-2">
                  Or continue with
                </span>
              </div>
            </div>

            {/* Email Login Form */}
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="username">Username or Email</Label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 transform -translate-y-1/2 size-4 text-muted-foreground" />
                  <Input
                    id="username"
                    type="text"
                    placeholder="Enter your username or email"
                    className={`pl-10 ${
                      fieldErrors.username
                        ? "border-red-500 focus-visible:ring-red-500"
                        : ""
                    }`}
                    value={formData.username}
                    onChange={(e) => {
                      setFormData(prev => ({ ...prev, username: e.target.value }));
                      setFieldErrors(prev => ({ ...prev, username: "" })); // Clear specific error
                    }}
                    required
                  />
                </div>
                {fieldErrors.username && (
                  <p className="text-sm text-red-600 mt-1">{fieldErrors.username}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 size-4 text-muted-foreground" />
                  <Input
                    id="password"
                    type="password"
                    placeholder="Enter your password"
                    className={`pl-10 ${
                      fieldErrors.password
                        ? "border-red-500 focus-visible:ring-red-500"
                        : ""
                    }`}
                    value={formData.password}
                    onChange={(e) => {
                      // Prevent spaces in password
                      const value = e.target.value.replace(/ /g, '');
                      setFormData(prev => ({ ...prev, password: value }));
                      setFieldErrors(prev => ({ ...prev, password: "" })); // Clear specific error
                    }}
                    required
                  />
                </div>
                {fieldErrors.password && (
                  <p className="text-sm text-red-600 mt-1">{fieldErrors.password}</p>
                )}
              </div>

              <Button
                type="submit" 
                className="w-full h-12" 
                disabled={isLoading}
              >
                {isLoading ? "Signing in..." : "Sign in"}
              </Button>
            </form>

            {/* Footer Links */}
            <div className="space-y-4 text-center text-sm">
              <Link 
                href="/forgot-password" 
                className="text-primary hover:underline"
              >
                Forgot your password?
              </Link>
              
              <div className="text-muted-foreground">
                Don't have an account?{" "}
                <Link 
                  href="/register" 
                  className="text-primary hover:underline font-medium"
                >
                  Sign up
                </Link>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

// Loading component
function LoginLoading() {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="w-full max-w-md space-y-6">
        <Card className="border-border/40">
          <CardHeader className="space-y-1 text-center">
            <CardTitle className="text-2xl font-bold">Loading...</CardTitle>
          </CardHeader>
        </Card>
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={<LoginLoading />}>
      <LoginContent />
    </Suspense>
  );
}
