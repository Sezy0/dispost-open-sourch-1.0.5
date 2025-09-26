"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { 
  Globe,
  Zap,
  Menu,
  X,
  ChevronRight,
} from "lucide-react";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { ThemeToggle } from "@/components/theme-toggle";

const navbarItems = [
  { label: "Features", href: "/#features" },
  { label: "Pricing", href: "/#pricing" },
  { label: "About", href: "/#about" },
  { label: "Contact", href: "/#contact" },
];

export default function TermsPage() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 10) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleScrollToSection = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const targetId = e.currentTarget.getAttribute("href")?.slice(2); // Remove /#
    if (!targetId) return;

    // Navigate to home page with hash
    window.location.href = `/#${targetId}`;
  };

  return (
    <div className="bg-background text-foreground flex min-h-[100dvh] flex-col items-center justify-items-center">
      {/* Header - Same as main page */}
      <header
        className={cn(
          "sticky top-0 z-50 w-full backdrop-blur-lg",
          isScrolled ? "bg-background/90 border-border/20 border-b shadow-sm" : "bg-transparent"
        )}
      >
        <div className="container mx-auto flex h-16 items-center justify-between px-4 md:px-6">
          <Link href="/">
            <div className="flex items-center gap-2 font-bold">
              <Zap className="size-6 text-primary" />
              <span className="text-xl">DisPost</span>
            </div>
          </Link>
          <nav className="hidden items-center gap-4 md:flex lg:gap-8">
            {navbarItems.map((item, i) => (
              <motion.a
                key={item.label}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: 0.1 + i * 0.05 }}
                href={item.href}
                onClick={item.href.startsWith("/#") ? handleScrollToSection : undefined}
                className="text-muted-foreground hover:text-foreground group relative text-sm font-medium transition-colors"
              >
                {item.label}
                <span className="bg-primary absolute -bottom-1 left-0 h-0.5 w-0 transition-all duration-300 group-hover:w-full"></span>
              </motion.a>
            ))}
          </nav>
          <div className="hidden cursor-pointer items-center gap-4 md:flex">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3, delay: 0.35 }}
            >
              <ThemeToggle className="rounded-full" />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3, delay: 0.4 }}
            >
              <Button variant="ghost" asChild>
                <Link href="/login">Login</Link>
              </Button>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3, delay: 0.5 }}
            >
              <Button className="cursor-pointer rounded-full font-medium transition-transform hover:scale-105" asChild>
                <Link href="/register">
                  Get Started
                  <ChevronRight className="ml-1 size-4" />
                </Link>
              </Button>
            </motion.div>
          </div>
          <div className="flex items-center gap-2 md:hidden">
            <ThemeToggle />
            <Button variant="ghost" size="icon" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
              {mobileMenuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
              <span className="sr-only">Toggle menu</span>
            </Button>
          </div>
        </div>
        {/* Mobile menu */}
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="bg-background/95 absolute inset-x-0 top-16 border-b backdrop-blur-lg md:hidden"
          >
            <div className="container mx-auto flex flex-col gap-4 px-4 py-4">
              {navbarItems.map((item, i) => (
                <motion.a
                  key={item.label}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.2, delay: i * 0.05 }}
                  href={item.href}
                  onClick={(e) => {
                    if (item.href.startsWith("/#")) {
                      handleScrollToSection(e);
                    }
                    setMobileMenuOpen(false);
                  }}
                  className="group relative overflow-hidden py-2 text-sm font-medium"
                >
                  <span className="relative z-10">{item.label}</span>
                  <span className="bg-primary absolute bottom-0 left-0 h-0.5 w-0 transition-all duration-300 group-hover:w-full"></span>
                </motion.a>
              ))}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: 0.3 }}
                className="border-border/30 mt-2 border-t pt-2"
              >
                <Link href="/register" onClick={() => setMobileMenuOpen(false)}>
                  <Button className="w-full rounded-full">
                    Get Started
                    <ChevronRight className="ml-2 size-4" />
                  </Button>
                </Link>
              </motion.div>
            </div>
          </motion.div>
        )}
      </header>

      {/* Main Content */}
      <main className="w-full flex-1">
        <div className="container mx-auto px-4 py-16 md:px-6 max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h1 className="text-4xl font-bold mb-8">Terms of Service</h1>
            <p className="text-muted-foreground mb-8">Last updated: December 2024</p>

            <div className="prose prose-gray dark:prose-invert max-w-none space-y-8">
              <section>
                <h2 className="text-2xl font-semibold mb-4">1. Agreement to Terms</h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  By accessing and using DisPost, you accept and agree to be bound by the terms and provision of this agreement. 
                  If you do not agree to abide by the above, please do not use this service.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  These Terms of Service ("Terms") govern your use of DisPost's social media management platform and services.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold mb-4">2. Use License</h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Permission is granted to temporarily access DisPost for personal, non-commercial transitory viewing only. 
                  This is the grant of a license, not a transfer of title, and under this license you may not:
                </p>
                <ul className="list-disc list-inside space-y-2 text-muted-foreground">
                  <li>Modify or copy the materials</li>
                  <li>Use the materials for any commercial purpose or for any public display</li>
                  <li>Attempt to reverse engineer any software contained on DisPost's platform</li>
                  <li>Remove any copyright or other proprietary notations from the materials</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-semibold mb-4">3. Account Registration</h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  To access certain features of DisPost, you must register for an account. When you register, you agree to:
                </p>
                <ul className="list-disc list-inside space-y-2 text-muted-foreground">
                  <li>Provide accurate, current, and complete information</li>
                  <li>Maintain and promptly update your account information</li>
                  <li>Maintain the security of your password and account</li>
                  <li>Accept responsibility for all activities under your account</li>
                  <li>Notify us immediately of any unauthorized use of your account</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-semibold mb-4">4. Acceptable Use</h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  You agree not to use DisPost to:
                </p>
                <ul className="list-disc list-inside space-y-2 text-muted-foreground">
                  <li>Violate any laws or regulations</li>
                  <li>Post spam, harassment, or offensive content</li>
                  <li>Infringe on intellectual property rights</li>
                  <li>Distribute malware or harmful code</li>
                  <li>Impersonate others or create fake accounts</li>
                  <li>Attempt to gain unauthorized access to our systems</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-semibold mb-4">5. Content and Social Media Posting</h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  When using DisPost to manage and post content to social media platforms:
                </p>
                <ul className="list-disc list-inside space-y-2 text-muted-foreground">
                  <li>You retain ownership of your content</li>
                  <li>You grant us permission to post on your behalf to connected platforms</li>
                  <li>You are responsible for ensuring your content complies with platform policies</li>
                  <li>We are not responsible for content moderation or removal by third-party platforms</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-semibold mb-4">6. Privacy and Data</h2>
                <p className="text-muted-foreground leading-relaxed">
                  Your privacy is important to us. Please review our Privacy Policy, which also governs your use of DisPost, 
                  to understand our practices regarding the collection and use of your information.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold mb-4">7. Payment and Subscriptions</h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  If you purchase a paid subscription:
                </p>
                <ul className="list-disc list-inside space-y-2 text-muted-foreground">
                  <li>Payments are processed securely through third-party providers</li>
                  <li>Subscriptions automatically renew unless cancelled</li>
                  <li>You may cancel your subscription at any time</li>
                  <li>Refunds are provided according to our refund policy</li>
                  <li>Price changes will be communicated in advance</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-semibold mb-4">8. Disclaimers</h2>
                <p className="text-muted-foreground leading-relaxed">
                  DisPost is provided on an "as is" basis. We make no warranties, expressed or implied, and hereby 
                  disclaim all other warranties including implied warranties or conditions of merchantability, fitness 
                  for a particular purpose, or non-infringement of intellectual property.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold mb-4">9. Limitations</h2>
                <p className="text-muted-foreground leading-relaxed">
                  In no event shall DisPost or its suppliers be liable for any damages (including, without limitation, 
                  damages for loss of data or profit, or due to business interruption) arising out of the use or inability 
                  to use DisPost, even if we have been notified orally or in writing of the possibility of such damage.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold mb-4">10. Termination</h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  We may terminate or suspend your account and access to DisPost immediately, without prior notice, 
                  if you breach these Terms of Service.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  Upon termination, your right to use DisPost will cease immediately, and we may delete your account 
                  and associated data according to our data retention policies.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold mb-4">11. Changes to Terms</h2>
                <p className="text-muted-foreground leading-relaxed">
                  We reserve the right to modify these Terms of Service at any time. We will notify users of significant 
                  changes by posting a notice on our platform or by email. Your continued use of DisPost after such 
                  modifications constitutes acceptance of the updated terms.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold mb-4">12. Contact Information</h2>
                <p className="text-muted-foreground leading-relaxed">
                  If you have any questions about these Terms of Service, please contact us through our support channels 
                  or email us at legal@dispost.com.
                </p>
              </section>

            </div>
          </motion.div>
        </div>
      </main>

      {/* Footer - Same as main page */}
      <footer className="bg-muted/30 text-foreground py-12 w-full">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Zap className="size-6 text-primary" />
                <span className="text-xl font-bold">DisPost</span>
              </div>
              <p className="text-muted-foreground">The ultimate social media management platform for modern businesses.</p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Product</h4>
              <ul className="space-y-2 text-muted-foreground">
                <li><Link href="/#features" className="hover:text-foreground transition-colors">Features</Link></li>
                <li><Link href="/#pricing" className="hover:text-foreground transition-colors">Pricing</Link></li>
                <li><Link href="#" className="hover:text-foreground transition-colors">API</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-muted-foreground">
                <li><Link href="/about" className="hover:text-foreground transition-colors">About</Link></li>
                <li><Link href="#" className="hover:text-foreground transition-colors">Blog</Link></li>
                <li><Link href="#" className="hover:text-foreground transition-colors">Careers</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Legal</h4>
              <ul className="space-y-2 text-muted-foreground">
                <li><Link href="/terms" className="hover:text-foreground transition-colors">Terms of Service</Link></li>
                <li><Link href="/privacy" className="hover:text-foreground transition-colors">Privacy Policy</Link></li>
                <li><Link href="#" className="hover:text-foreground transition-colors">Cookie Policy</Link></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-border mt-8 pt-8 text-center text-muted-foreground">
            <p>&copy; 2025 DisPost. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}