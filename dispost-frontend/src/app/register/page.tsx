"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Globe, Mail, User, Lock } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { startDiscordAuth } from "@/utils/discord";

// Discord Icon Component
const DiscordIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M20.222 0c1.406 0 2.54 1.137 2.607 2.475V24l-2.677-2.273-1.47-1.338-1.604-1.398.67 2.205H3.71c-1.402 0-2.54-1.065-2.54-2.476V2.48C1.17 1.142 2.31.003 3.715.003h16.5L20.222 0zm-6.118 5.683h-.03l-.202.2c2.073.6 3.076 1.537 3.076 1.537-1.336-.668-2.54-1.002-3.744-1.137-.87-.135-1.74-.064-2.475 0h-.2c-.47 0-1.47.2-2.81.735-.467.203-.735.336-.735.336s1.002-1.002 3.21-1.537l-.135-.135s-1.672-.064-3.477 1.27c0 0-1.805 3.144-1.805 7.02 0 0 1 1.74 3.743 1.806 0 0 .4-.533.805-1.002-1.54-.4-2.172-1.27-2.172-1.27s.135.06.335.2h.06c.03 0 .044.015.06.03v.006c.016.016.03.03.06.03.33.136.66.27.93.4.466.202 1.065.403 1.8.536.93.135 1.996.2 3.21 0 .6-.135 1.2-.267 1.8-.535.39-.2.87-.4 1.397-.737 0 0-.6.936-2.205 1.27.33.466.795 1 .795 1 2.744-.06 3.81-1.8 3.87-1.726 0-3.87-1.815-7.02-1.815-7.02-1.635-1.214-3.165-1.26-3.435-1.26l.056-.02zm.168 4.413c.703 0 1.27.6 1.27 1.335 0 .74-.57 1.34-1.27 1.34-.7 0-1.27-.6-1.27-1.34.002-.74.573-1.338 1.27-1.335zm-4.543 0c.7 0 1.266.6 1.266 1.335 0 .74-.57 1.34-1.27 1.34-.7 0-1.27-.6-1.27-1.34 0-.74.57-1.335 1.27-1.335z"/>
  </svg>
);

export default function RegisterPage() {
  const { register, isLoading } = useAuth();
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
    confirmPassword: ""
  });
  const [fieldErrors, setFieldErrors] = useState<{ [key: string]: string }>({});

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Clear previous errors
    setFieldErrors({});
    
    // Basic validation
    const newErrors: { [key: string]: string } = {};
    
    // Check for spaces in username
    if (formData.username.includes(' ')) {
      newErrors.username = "Username cannot contain spaces.";
    }
    
    // Check for spaces in password
    if (formData.password.includes(' ')) {
      newErrors.password = "Password cannot contain spaces.";
    }
    
    // Check password length
    if (formData.password.length < 6) {
      newErrors.password = "Password must be at least 6 characters.";
    }
    
    // Check password confirmation
    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = "Passwords don't match!";
    }
    
    // If there are validation errors, show them and return
    if (Object.keys(newErrors).length > 0) {
      setFieldErrors(newErrors);
      return;
    }
    
    // Call register from context
    const result = await register({
      username: formData.username,
      email: formData.email,
      password: formData.password
    });
    
    // Handle registration errors
    if (!result.success && result.errors) {
      const newFieldErrors: { [key: string]: string } = {};
      
      // Show specific error messages for each field
      if (result.errors.username) {
        newFieldErrors.username = result.errors.username[0];
      }
      if (result.errors.email) {
        newFieldErrors.email = result.errors.email[0];
      }
      if (result.errors.password) {
        newFieldErrors.password = result.errors.password[0];
      }
      
      setFieldErrors(newFieldErrors);
    }
  };

  const handleDiscordRegister = () => {
    // Start Discord OAuth flow
    startDiscordAuth();
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="w-full max-w-md space-y-6">
        {/* Register Card */}
        <Card className="border-border/40">
          <CardHeader className="space-y-1 text-center">
            <CardTitle className="text-2xl font-bold">Create an account</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {/* Discord Register */}
            <Button
              variant="outline"
              className="w-full h-12 gap-2 hover:bg-[#5865F2] hover:text-white hover:border-[#5865F2] transition-colors"
              onClick={handleDiscordRegister}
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
                  Or register with email
                </span>
              </div>
            </div>

            {/* Username Register Form */}
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="username">Username</Label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 transform -translate-y-1/2 size-4 text-muted-foreground" />
                  <Input
                    id="username"
                    type="text"
                    placeholder="Choose a username"
                    className={`pl-10 ${
                      fieldErrors.username
                        ? "border-red-500 focus-visible:ring-red-500"
                        : ""
                    }`}
                    value={formData.username}
                    onChange={(e) => {
                      // Prevent spaces in username
                      const value = e.target.value.replace(/ /g, '');
                      setFormData(prev => ({ ...prev, username: value }));
                      setFieldErrors(prev => ({ ...prev, username: "" }));
                    }}
                    required
                  />
                </div>
                {fieldErrors.username && (
                  <p className="text-sm text-red-600 mt-1">{fieldErrors.username}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 size-4 text-muted-foreground" />
                  <Input
                    id="email"
                    type="email"
                    placeholder="Enter your email"
                    className={`pl-10 ${
                      fieldErrors.email
                        ? "border-red-500 focus-visible:ring-red-500"
                        : ""
                    }`}
                    value={formData.email}
                    onChange={(e) => {
                      setFormData(prev => ({ ...prev, email: e.target.value }));
                      setFieldErrors(prev => ({ ...prev, email: "" }));
                    }}
                    required
                  />
                </div>
                {fieldErrors.email && (
                  <p className="text-sm text-red-600 mt-1">{fieldErrors.email}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 size-4 text-muted-foreground" />
                  <Input
                    id="password"
                    type="password"
                    placeholder="Create a password (min. 6 characters)"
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
                      setFieldErrors(prev => ({ ...prev, password: "" }));
                    }}
                    required
                  />
                </div>
                {fieldErrors.password && (
                  <p className="text-sm text-red-600 mt-1">{fieldErrors.password}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="confirmPassword">Confirm Password</Label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 size-4 text-muted-foreground" />
                  <Input
                    id="confirmPassword"
                    type="password"
                    placeholder="Confirm your password"
                    className={`pl-10 ${
                      fieldErrors.confirmPassword
                        ? "border-red-500 focus-visible:ring-red-500"
                        : ""
                    }`}
                    value={formData.confirmPassword}
                    onChange={(e) => {
                      // Prevent spaces in confirm password
                      const value = e.target.value.replace(/ /g, '');
                      setFormData(prev => ({ ...prev, confirmPassword: value }));
                      setFieldErrors(prev => ({ ...prev, confirmPassword: "" }));
                    }}
                    required
                  />
                </div>
                {fieldErrors.confirmPassword && (
                  <p className="text-sm text-red-600 mt-1">{fieldErrors.confirmPassword}</p>
                )}
              </div>

              <Button
                type="submit" 
                className="w-full h-12" 
                disabled={isLoading}
              >
                {isLoading ? "Creating account..." : "Create account"}
              </Button>
            </form>

            {/* Footer Links */}
            <div className="space-y-4 text-center text-sm">
              <p className="text-xs text-muted-foreground">
                By creating an account, you agree to our{" "}
                <Link href="/terms" className="text-primary hover:underline">
                  Terms of Service
                </Link>{" "}
                and{" "}
                <Link href="/privacy" className="text-primary hover:underline">
                  Privacy Policy
                </Link>
              </p>
              
              <div className="text-muted-foreground">
                Already have an account?{" "}
                <Link 
                  href="/login" 
                  className="text-primary hover:underline font-medium"
                >
                  Sign in
                </Link>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
