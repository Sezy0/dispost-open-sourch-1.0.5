"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { 
  Zap,
  Menu,
  X,
  ChevronRight,
  Users,
  Globe,
  Trophy,
  Target,
  Heart,
  Lightbulb,
  Shield,
  Rocket,
  Star,
  TrendingUp
} from "lucide-react";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { ThemeToggle } from "@/components/theme-toggle";

const navbarItems = [
  { label: "Features", href: "/#features" },
  { label: "Pricing", href: "/#pricing" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/#contact" },
];

const stats = [
  { number: "50K+", label: "Active Users" },
  { number: "1M+", label: "Posts Scheduled" },
  { number: "25+", label: "Platforms Supported" },
  { number: "99.9%", label: "Uptime" }
];

const values = [
  {
    icon: Heart,
    title: "User-Centric",
    description: "We put our users first, designing every feature with their success in mind."
  },
  {
    icon: Shield,
    title: "Privacy & Security",
    description: "Your data is protected with enterprise-grade security and privacy measures."
  },
  {
    icon: Lightbulb,
    title: "Innovation",
    description: "We constantly innovate to provide cutting-edge social media management tools."
  },
  {
    icon: Globe,
    title: "Global Reach",
    description: "Supporting creators and businesses worldwide with localized features."
  }
];

const teamMembers = [
  {
    name: "Alex Johnson",
    role: "CEO & Co-Founder",
    description: "Former social media strategist with 10+ years of experience helping brands grow online.",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face"
  },
  {
    name: "Sarah Chen",
    role: "CTO & Co-Founder", 
    description: "Tech veteran who previously led engineering teams at major social media platforms.",
    avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b631?w=150&h=150&fit=crop&crop=face"
  },
  {
    name: "Marcus Rivera",
    role: "Head of Product",
    description: "Product expert passionate about creating tools that empower content creators.",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face"
  },
  {
    name: "Emily Davis",
    role: "Head of Design",
    description: "Design leader focused on creating beautiful, intuitive user experiences.",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face"
  }
];

export default function AboutPage() {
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
      {/* Header */}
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
                className={cn(
                  "text-muted-foreground hover:text-foreground group relative text-sm font-medium transition-colors",
                  item.href === "/about" && "text-foreground"
                )}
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
        {/* Hero Section */}
        <section className="relative isolate w-full py-20 md:py-32">
          <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,hsl(var(--primary)/0.1),transparent_70%)]"></div>
          <div className="container mx-auto px-4 md:px-6 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <h1 className="text-4xl font-bold tracking-tight md:text-6xl mb-6">
                About <span className="text-primary">DisPost</span>
              </h1>
              <p className="text-muted-foreground text-lg md:text-xl mb-8 max-w-3xl mx-auto">
                We're on a mission to empower creators and businesses worldwide with the ultimate 
                social media management platform. Built by passionate people who believe in the 
                power of authentic connection.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="w-full py-16">
          <div className="container mx-auto px-4 md:px-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {stats.map((stat, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="text-center"
                >
                  <div className="text-3xl md:text-4xl font-bold text-primary mb-2">
                    {stat.number}
                  </div>
                  <div className="text-muted-foreground text-sm md:text-base">
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Story Section */}
        <section className="w-full py-16 md:py-24">
          <div className="container mx-auto px-4 md:px-6">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
              >
                <h2 className="text-3xl font-bold mb-6">Our Story</h2>
                <div className="space-y-4 text-muted-foreground">
                  <p>
                    DisPost was born from a simple frustration: managing multiple social media accounts 
                    was time-consuming, complex, and often ineffective. Our founders, having worked with 
                    hundreds of brands and creators, saw the need for a platform that could truly simplify 
                    social media management without sacrificing quality or authenticity.
                  </p>
                  <p>
                    What started as a weekend project in 2023 has grown into a platform trusted by over 
                    50,000 creators and businesses worldwide. We've helped schedule millions of posts, 
                    saved countless hours, and enabled authentic connections between brands and their audiences.
                  </p>
                  <p>
                    Today, we continue to innovate and evolve, always keeping our users' success at the 
                    heart of everything we do.
                  </p>
                </div>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="relative"
              >
                <div className="bg-primary/10 rounded-2xl p-8 relative overflow-hidden">
                  <div className="absolute top-4 right-4">
                    <Rocket className="size-8 text-primary/30" />
                  </div>
                  <div className="space-y-4">
                    <div className="flex items-center gap-3">
                      <div className="bg-primary/20 p-2 rounded-lg">
                        <TrendingUp className="size-5 text-primary" />
                      </div>
                      <span className="font-medium">2023: DisPost is founded</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="bg-primary/20 p-2 rounded-lg">
                        <Users className="size-5 text-primary" />
                      </div>
                      <span className="font-medium">10K+ users in first 6 months</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="bg-primary/20 p-2 rounded-lg">
                        <Star className="size-5 text-primary" />
                      </div>
                      <span className="font-medium">1M+ posts successfully scheduled</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="bg-primary/20 p-2 rounded-lg">
                        <Trophy className="size-5 text-primary" />
                      </div>
                      <span className="font-medium">50K+ active users today</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Values Section */}
        <section className="w-full py-16 md:py-24 bg-muted/30">
          <div className="container mx-auto px-4 md:px-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="text-center mb-16"
            >
              <h2 className="text-3xl font-bold mb-4">Our Values</h2>
              <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                These core values guide everything we do, from product development to customer support.
              </p>
            </motion.div>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {values.map((value, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="text-center"
                >
                  <div className="bg-primary/10 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4">
                    <value.icon className="size-8 text-primary" />
                  </div>
                  <h3 className="font-semibold mb-2">{value.title}</h3>
                  <p className="text-muted-foreground text-sm">{value.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Team Section */}
        <section className="w-full py-16 md:py-24">
          <div className="container mx-auto px-4 md:px-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="text-center mb-16"
            >
              <h2 className="text-3xl font-bold mb-4">Meet Our Team</h2>
              <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                The passionate people behind DisPost, working every day to make social media management 
                easier and more effective for everyone.
              </p>
            </motion.div>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {teamMembers.map((member, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="text-center group"
                >
                  <div className="relative mb-4">
                    <img
                      src={member.avatar}
                      alt={member.name}
                      className="w-32 h-32 rounded-2xl mx-auto object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <h3 className="font-semibold text-lg mb-1">{member.name}</h3>
                  <p className="text-primary text-sm font-medium mb-2">{member.role}</p>
                  <p className="text-muted-foreground text-sm">{member.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="relative isolate w-full py-20 md:py-32">
          <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,hsl(var(--primary)/0.1),transparent_70%)]"></div>
          <div className="container mx-auto px-4 md:px-6 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <h2 className="text-3xl font-bold tracking-tight md:text-4xl mb-4">
                Ready to Join Our Community?
              </h2>
              <p className="text-muted-foreground text-lg mb-8 max-w-2xl mx-auto">
                Join thousands of creators and businesses who trust DisPost to manage their social media presence.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" className="px-8 h-12 rounded-full" asChild>
                  <Link href="/register">
                    Start Free Trial
                    <ChevronRight className="ml-2 size-4" />
                  </Link>
                </Button>
                <Button size="lg" variant="outline" className="px-8 h-12 rounded-full" asChild>
                  <Link href="/#contact">Contact Us</Link>
                </Button>
              </div>
            </motion.div>
          </div>
        </section>
      </main>

      {/* Footer */}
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