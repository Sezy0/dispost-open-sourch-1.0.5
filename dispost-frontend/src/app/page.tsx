"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { 
  Calendar, 
  BarChart3, 
  Users, 
  Zap, 
  Shield, 
  Globe,
  ArrowRight,
  Check,
  Menu,
  X,
  ChevronRight,
  Eye,
  Copy,
  Circle
} from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { ThemeToggle } from "@/components/theme-toggle";
import { useStats } from "@/hooks/useStats";
import { StatItem } from "@/components/ui/stat-item";
import { MotionWrapper } from "@/components/motion-wrapper";
import { useMounted } from "@/hooks/useMounted";

const navbarItems = [
  { label: "Features", href: "#features" },
  { label: "How It Works", href: "#how-it-works" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "Pricing", href: "#pricing" },
  { label: "FAQ", href: "#faq" },
];

const features = [
  {
    title: "Smart Scheduling",
    description: "Schedule your posts across multiple platforms with our intelligent timing recommendations and automation.",
    icon: <Calendar className="size-5" />,
  },
  {
    title: "Real-time Analytics",
    description: "Track your performance with detailed analytics and actionable insights to grow your audience effectively.",
    icon: <BarChart3 className="size-5" />,
  },
  {
    title: "Team Collaboration",
    description: "Work together with your team, assign roles, and manage permissions seamlessly across all your projects.",
    icon: <Users className="size-5" />,
  },
  {
    title: "Advanced Automation", 
    description: "Automate repetitive tasks and focus on creating engaging content that resonates with your audience.",
    icon: <Zap className="size-5" />,
  },
  {
    title: "Enterprise Security",
    description: "Your data is safe with enterprise-grade security, encryption, and 99.9% uptime guarantee.",
    icon: <Shield className="size-5" />,
  },
  {
    title: "Multi-Platform Support",
    description: "Connect all your social media accounts and manage them from one unified, intuitive dashboard.",
    icon: <Globe className="size-5" />,
  },
];

export default function Home() {
  const mounted = useMounted();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { stats, loading: statsLoading, error: statsError } = useStats();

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
    const targetId = e.currentTarget.getAttribute("href")?.slice(1);
    if (!targetId) return;

    const element = document.getElementById(targetId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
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
              mounted ? (
                <motion.a
                  key={item.label}
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: 0.1 + i * 0.05 }}
                  href={item.href}
                  onClick={item.href.startsWith("#") ? handleScrollToSection : undefined}
                  className="text-muted-foreground hover:text-foreground group relative text-sm font-medium transition-colors"
                >
                  {item.label}
                  <span className="bg-primary absolute -bottom-1 left-0 h-0.5 w-0 transition-all duration-300 group-hover:w-full"></span>
                </motion.a>
              ) : (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={item.href.startsWith("#") ? handleScrollToSection : undefined}
                  className="text-muted-foreground hover:text-foreground group relative text-sm font-medium transition-colors"
                >
                  {item.label}
                  <span className="bg-primary absolute -bottom-1 left-0 h-0.5 w-0 transition-all duration-300 group-hover:w-full"></span>
                </a>
              )
            ))}  
          </nav>
          <div className="hidden cursor-pointer items-center gap-4 md:flex">
            {mounted ? (
              <>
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
              </>
            ) : (
              <>
                <ThemeToggle className="rounded-full" />
                <Button variant="ghost" asChild>
                  <Link href="/login">Login</Link>
                </Button>
                <Button className="cursor-pointer rounded-full font-medium transition-transform hover:scale-105" asChild>
                  <Link href="/register">
                    Get Started
                    <ChevronRight className="ml-1 size-4" />
                  </Link>
                </Button>
              </>
            )}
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
                    handleScrollToSection(e);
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

      <main className="w-full flex-1">
        {/* Hero Section */}
        <section className="relative isolate container mx-auto w-full py-20 md:py-32 lg:py-40">
          <div className="relative z-10 px-4 md:px-6">
            <div className="grid items-center gap-12 lg:grid-cols-2">
              {/* Left Column - Text Content */}
              <div className="mx-auto max-w-2xl text-left lg:mx-0">
                <div>
                  <Badge
                    className="mb-4 rounded-full px-4 py-1.5 text-sm font-medium shadow-sm transition-none"
                    variant="secondary"
                  >
                    <span className="text-primary mr-1">✦</span> Social Media Management Platform
                  </Badge>
                </div>
                <h1 className="from-foreground via-foreground/90 to-foreground/70 mb-6 bg-gradient-to-r bg-clip-text text-4xl font-bold tracking-tight text-transparent md:text-5xl lg:text-6xl">
                  Manage Your <span className="font-serif font-light italic">Social Media</span>{" "}
                  <span className="text-primary inline-flex items-baseline gap-1">
                    <div className="bg-primary/10 flex items-center justify-center rounded-full p-1 md:p-2">
                      <Zap className="size-6 md:size-8" />
                    </div>
                    <span>Like a Pro</span>
                  </span>
                </h1>
                <p className="text-muted-foreground mb-8 text-lg leading-relaxed md:text-xl">
                  Schedule, analyze, and optimize your social media presence across all platforms with real-time insights and automation.
                </p>
                <div className="flex flex-col gap-4 sm:flex-row">
                  <Link href="/register">
                    <Button
                      size="lg"
                      className="h-12 cursor-pointer rounded-full px-8 text-base shadow-md transition-transform duration-300 hover:translate-y-[-2px] hover:shadow-lg"
                    >
                      Start Free Trial
                      <ArrowRight className="ml-2 size-4" />
                    </Button>
                  </Link>
                  <Link href="#features">
                    <Button
                      size="lg"
                      variant="outline"
                      className="border-primary/20 hover:border-primary/50 h-12 cursor-pointer rounded-full px-8 text-base transition-transform duration-300 hover:translate-y-[-2px]"
                    >
                      View Features
                    </Button>
                  </Link>
                </div>
                <div className="mt-8 flex flex-wrap items-center gap-6">
                  <div className="text-muted-foreground flex items-center gap-2 text-sm">
                    <Check className="text-primary size-5" />
                    <span>Real-time Analytics</span>
                  </div>
                  <div className="text-muted-foreground flex items-center gap-2 text-sm">
                    <Check className="text-primary size-5" />
                    <span>Smart Scheduling</span>
                  </div>
                  <div className="text-muted-foreground flex items-center gap-2 text-sm">
                    <Check className="text-primary size-5" />
                    <span>Team Collaboration</span>
                  </div>
                </div>
              </div>

              {/* Right Column - Preview Card */}
              <div className="relative hidden lg:block">
                <Card className="border-border/40 from-background to-background/95 relative overflow-hidden rounded-2xl bg-gradient-to-b shadow-xl backdrop-blur">
                  <CardContent className="p-0">
                    {/* Header */}
                    <div className="flex items-center justify-between border-b p-4">
                      <div className="flex items-center gap-3">
                        <div className="flex gap-2">
                          <div className="size-3 rounded-full bg-red-500"></div>
                          <div className="size-3 rounded-full bg-yellow-500"></div>
                          <div className="size-3 rounded-full bg-green-500"></div>
                        </div>
                        <span className="text-sm font-medium">DisPost Dashboard</span>
                      </div>
                    </div>

                    {/* Content */}
                    <div className="space-y-6 p-6">
                      {/* Analytics Preview */}
                      <div className="space-y-4">
                        <div className="flex items-center justify-between">
                          <div className="text-sm font-medium">Analytics Overview</div>
                          <BarChart3 className="text-muted-foreground size-4" />
                        </div>
                        <div className="space-y-2">
                          <div className="from-primary via-gray-600 to-gray-400 h-16 w-full rounded-xl bg-gradient-to-r"></div>
                          <div className="text-muted-foreground grid grid-cols-3 gap-2 text-xs text-center">
                            <div>Engagement</div>
                            <div>Reach</div>
                            <div>Growth</div>
                          </div>
                        </div>
                      </div>

                      {/* Controls Preview */}
                      <div className="space-y-4">
                        <div className="flex items-center justify-between">
                          <div className="text-sm font-medium">Quick Actions</div>
                          <Eye className="text-muted-foreground size-4" />
                        </div>
                        <div className="space-y-3">
                          <div className="flex gap-2">
                            <Button className="w-full shadow-sm transition-none" variant="secondary">
                              <Calendar className="mr-2 size-4" />
                              Schedule Post
                            </Button>
                            <Button className="w-full shadow-sm transition-none" variant="outline">
                              <BarChart3 className="mr-2 size-4" />
                              View Analytics
                            </Button>
                          </div>
                          <Card className="w-full">
                            <CardContent className="p-4">
                              <div className="flex items-center gap-3">
                                <div className="bg-primary/10 flex size-8 items-center justify-center rounded-full">
                                  <Zap className="text-primary size-4" />
                                </div>
                                <div className="flex-1">
                                  <div className="bg-foreground/90 mb-2 h-2 w-32 rounded"></div>
                                  <div className="bg-muted-foreground/60 h-1.5 w-20 rounded"></div>
                                </div>
                                <div className="text-primary text-xs font-semibold">+24%</div>
                              </div>
                            </CardContent>
                          </Card>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_90%_30%,hsl(var(--muted)),transparent_35%)] blur-3xl"></div>
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_10%_70%,hsl(var(--muted)),transparent_10%)] blur-3xl"></div>
        </section>

        {/* Statistics Section */}
        <section className="relative isolate w-full py-16 md:py-24">
          <div className="container mx-auto px-4 md:px-6">
            <MotionWrapper
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="grid grid-cols-2 gap-8 md:grid-cols-4"
            >
              <StatItem
                value={stats?.posts_managed || 0}
                label="Posts Managed"
                loading={false} // Don't show loading to prevent layout shift
                formatNumber={true}
              />
              <StatItem
                value={stats?.active_users || 0}
                label="Active Users"
                loading={false} // Don't show loading to prevent layout shift
                formatNumber={true}
              />
              <StatItem
                value={stats?.platforms || 3}
                label="Platforms"
                loading={false} // Don't show loading to prevent layout shift
                formatNumber={false}
              />
              <StatItem
                value={`${stats?.uptime || 99.9}%`}
                label="Uptime"
                loading={false} // Don't show loading to prevent layout shift
                formatNumber={false}
              />
            </MotionWrapper>
          </div>
        </section>

        {/* Features Section */}
        <section id="features" className="relative isolate w-full py-20 md:py-32">
          <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,hsl(var(--primary)/0.03),transparent_70%)]"></div>
          <div className="container mx-auto px-4 md:px-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="mb-12 flex flex-col items-center justify-center space-y-4 text-center"
            >
              <Badge
                className="rounded-full px-4 py-1.5 text-sm font-medium shadow-sm"
                variant="secondary"
              >
                <span className="text-primary mr-1">✦</span> Features
              </Badge>
              <h2 className="from-foreground to-foreground/80 bg-gradient-to-r bg-clip-text text-3xl font-bold tracking-tight text-transparent md:text-4xl">
                Everything You Need for Social Media Success
              </h2>
              <p className="text-muted-foreground max-w-[800px] md:text-lg">
                Powerful tools and features designed to help you manage, analyze, and grow your social media presence.
              </p>
            </motion.div>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {features.map((feature, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  whileHover={{ y: -5, transition: { duration: 0.2 } }}
                >
                  <Card className="border-border/40 from-card to-card/50 hover:border-primary/20 group h-full overflow-hidden bg-gradient-to-b backdrop-blur transition-all hover:shadow-lg">
                    <CardContent className="flex h-full flex-col p-6">
                      <div className="bg-primary/10 text-primary group-hover:bg-primary/20 mb-4 flex size-12 items-center justify-center rounded-full transition-colors duration-300">
                        {feature.icon}
                      </div>
                      <h3 className="mb-2 text-xl font-bold">
                        {feature.title}
                      </h3>
                      <p className="text-muted-foreground text-pretty">{feature.description}</p>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* How It Works Section */}
        <section id="how-it-works" className="relative isolate w-full py-20 md:py-32 bg-muted/30">
          <div className="absolute inset-0 -z-10 bg-[linear-gradient(to_right,rgba(from_var(--muted-foreground)_r_g_b_/_0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(from_var(--muted-foreground)_r_g_b_/_0.05)_1px,transparent_1px)] bg-[size:3rem_3rem]"></div>
          
          <div className="container mx-auto px-4 md:px-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="mb-16 flex flex-col items-center justify-center space-y-4 text-center"
            >
              <Badge
                className="rounded-full px-4 py-1.5 text-sm font-medium shadow-sm"
                variant="secondary"
              >
                <span className="text-primary mr-1">✦</span> How It Works
              </Badge>
              <h2 className="from-foreground to-foreground/80 bg-gradient-to-r bg-clip-text text-3xl font-bold tracking-tight text-transparent md:text-4xl">
                Simple Process, Powerful Results
              </h2>
              <p className="text-muted-foreground max-w-[800px] md:text-lg">
                Get started with DisPost in just a few simple steps and transform your social media presence.
              </p>
            </motion.div>

            <div className="grid gap-8 md:grid-cols-3 md:gap-12">
              {[
                {
                  step: "01",
                  title: "Connect Your Accounts",
                  description: "Link your social media accounts securely with just a few clicks.",
                  icon: <Globe className="size-5" />,
                },
                {
                  step: "02",
                  title: "Create & Schedule",
                  description: "Design your posts and schedule them across all platforms with smart timing.",
                  icon: <Calendar className="size-5" />,
                },
                {
                  step: "03",
                  title: "Track & Optimize",
                  description: "Monitor performance with real-time analytics and optimize your strategy.",
                  icon: <BarChart3 className="size-5" />,
                },
              ].map((step, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.2 }}
                  className="relative z-10 flex flex-col items-center space-y-4 text-center"
                >
                  <div className="bg-primary/10 text-primary group-hover:bg-primary/20 relative flex size-16 items-center justify-center rounded-full bg-gradient-to-br from-primary to-primary/70 text-primary-foreground text-xl font-bold shadow-lg transition-colors duration-300">
                    {step.step}
                    <div
                      className="bg-primary/20 absolute inset-0 animate-ping rounded-full opacity-75"
                      style={{
                        animationDuration: "3s",
                        animationDelay: `${i * 0.5}s`,
                      }}
                    ></div>
                  </div>
                  <div className="bg-primary/10 text-primary mb-4 flex size-12 items-center justify-center rounded-full transition-colors duration-300">
                    {step.icon}
                  </div>
                  <h3 className="text-xl font-bold">{step.title}</h3>
                  <p className="text-muted-foreground text-pretty">{step.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials Section */}
        <section id="testimonials" className="relative isolate w-full py-20 md:py-32">
          <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,hsl(var(--primary)/0.03),transparent_70%)]"></div>
          
          <div className="container mx-auto px-4 md:px-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="mb-12 flex flex-col items-center justify-center space-y-4 text-center"
            >
              <Badge
                className="rounded-full px-4 py-1.5 text-sm font-medium shadow-sm"
                variant="secondary"
              >
                <span className="text-primary mr-1">✦</span> Testimonials
              </Badge>
              <h2 className="from-foreground to-foreground/80 bg-gradient-to-r bg-clip-text text-3xl font-bold tracking-tight text-transparent md:text-4xl">
                Loved by creators worldwide
              </h2>
              <p className="text-muted-foreground max-w-[500px] md:text-lg">
                See what our community is saying about DisPost
              </p>
            </motion.div>

            {/* Testimonial Grid */}
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {[
                {
                  name: "Sarah Johnson",
                  title: "Content Creator",
                  avatar: "SJ",
                  content: "DisPost has transformed how I manage my social media. The analytics are incredibly detailed and the scheduling is so intuitive!",
                  rating: 5,
                },
                {
                  name: "Mike Chen",
                  title: "Digital Marketing Agency",
                  avatar: "MC",
                  content: "Managing 50+ client accounts was a nightmare before DisPost. Now our team works seamlessly together with amazing results.",
                  rating: 5,
                },
                {
                  name: "Emma Rodriguez",
                  title: "E-commerce Founder",
                  avatar: "ER",
                  content: "The real-time analytics helped us increase our engagement by 300%. DisPost is an absolute game-changer for businesses.",
                  rating: 5,
                },
                {
                  name: "David Park",
                  title: "Influencer",
                  avatar: "DP",
                  content: "I love how I can schedule posts across all platforms at once. The smart timing feature helped me reach more of my audience.",
                  rating: 5,
                },
                {
                  name: "Lisa Thompson",
                  title: "Social Media Manager",
                  avatar: "LT",
                  content: "The team collaboration features are outstanding. We can manage multiple brands efficiently without any confusion.",
                  rating: 5,
                },
                {
                  name: "Alex Kumar",
                  title: "Startup Founder",
                  avatar: "AK",
                  content: "DisPost's automation saved us 20 hours per week. Now we can focus on creating amazing content instead of managing posts.",
                  rating: 5,
                },
              ].map((testimonial, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  whileHover={{ y: -5, transition: { duration: 0.2 } }}
                >
                  <Card className="border-border/40 from-card to-card/50 hover:border-primary/20 group h-full overflow-hidden bg-gradient-to-b backdrop-blur transition-all hover:shadow-lg">
                    <CardContent className="flex h-full flex-col p-6">
                      <div className="mb-4 flex items-center gap-3">
                        <div className="bg-primary text-primary-foreground flex size-12 items-center justify-center rounded-full text-lg font-semibold">
                          {testimonial.avatar}
                        </div>
                        <div>
                          <h3 className="text-foreground text-lg font-semibold">{testimonial.name}</h3>
                          <p className="text-muted-foreground text-sm">{testimonial.title}</p>
                        </div>
                      </div>
                      <p className="text-muted-foreground mb-4 flex-1 text-pretty">{testimonial.content}</p>
                      <div className="flex gap-1">
                        {Array.from({ length: testimonial.rating }).map((_, i) => (
                          <div key={i} className="text-primary size-4">★</div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Pricing Section */}
        <section id="pricing" className="relative isolate w-full py-20 md:py-32 bg-muted/30">
          <div className="absolute inset-0 overflow-hidden">
            <div className="bg-primary/10 absolute top-0 right-0 size-80 translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl" />
            <div className="bg-secondary/10 absolute bottom-0 left-0 size-80 -translate-x-1/2 translate-y-1/2 rounded-full blur-3xl" />
          </div>
          
          <div className="container mx-auto px-4 md:px-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="mb-16 flex flex-col items-center justify-center space-y-4 text-center"
            >
              <Badge
                className="rounded-full px-4 py-1.5 text-sm font-medium shadow-sm"
                variant="secondary"
              >
                <span className="text-primary mr-1">✦</span> Pricing
              </Badge>
              <h2 className="from-foreground to-foreground/80 bg-gradient-to-r bg-clip-text text-3xl font-bold tracking-tight text-transparent md:text-4xl">
                Choose your perfect plan
              </h2>
              <p className="text-muted-foreground max-w-[800px] md:text-lg">
                Start building your social media presence for free. Upgrade when you're ready to scale.
              </p>
            </motion.div>

            <div className="mx-auto grid max-w-5xl gap-8 md:grid-cols-3 lg:gap-12">
              {/* Free Plan */}
              <Card className="group relative flex flex-col overflow-hidden border-2 transition-all duration-300">
                <CardHeader className="space-y-2 border-b">
                  <CardTitle className="text-3xl font-medium">Free</CardTitle>
                  <div className="flex items-baseline">
                    <span className="text-4xl font-bold tracking-tight lg:text-5xl">$0</span>
                    <span className="text-muted-foreground text-lg">/month</span>
                  </div>
                  <p className="text-muted-foreground text-sm">Perfect for getting started</p>
                </CardHeader>
                <CardContent className="flex-1 pt-6">
                  <ul className="space-y-3">
                    {[
                      "Up to 3 social accounts",
                      "10 scheduled posts/month",
                      "Basic analytics",
                      "Standard support",
                      "Mobile app access",
                    ].map((feature, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <div className="bg-primary/15 flex items-center justify-center rounded-full p-1">
                          <Check className="text-primary size-3 stroke-2" />
                        </div>
                        <span className="text-sm">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
                <CardFooter>
                  <Button
                    variant="outline"
                    className="hover:bg-muted/50 h-12 w-full text-base font-medium transition-all duration-200"
                    size="lg"
                    asChild
                  >
                    <Link href="/register">Get Started Free</Link>
                  </Button>
                </CardFooter>
              </Card>

              {/* Pro Plan */}
              <Card className="group ring-primary/50 from-card to-primary/5 relative border-2 bg-gradient-to-b ring-2 transition-all duration-300">
                <CardHeader className="space-y-2 border-b">
                  <div className="flex items-center gap-2">
                    <CardTitle className="text-3xl font-medium">Pro</CardTitle>
                    <Badge className="bg-primary text-primary-foreground">Popular</Badge>
                  </div>
                  <div className="flex items-baseline">
                    <span className="text-4xl font-bold tracking-tight lg:text-5xl">$19</span>
                    <span className="text-muted-foreground text-lg">/month</span>
                  </div>
                  <p className="text-muted-foreground text-sm">Best for growing businesses</p>
                </CardHeader>
                <CardContent className="flex-1 pt-6">
                  <p className="text-muted-foreground mb-4 text-sm font-medium">
                    Everything in Free, plus:
                  </p>
                  <ul className="space-y-3">
                    {[
                      "Unlimited social accounts",
                      "Unlimited scheduled posts",
                      "Advanced analytics & reporting",
                      "Team collaboration (5 users)",
                      "AI-powered content suggestions",
                      "Priority support",
                      "Custom branding",
                    ].map((feature, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <div className="bg-primary/15 flex items-center justify-center rounded-full p-1">
                          <Check className="text-primary size-3 stroke-2" />
                        </div>
                        <span className="text-sm font-medium">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
                <CardFooter>
                  <Button
                    className="h-12 w-full text-base font-medium"
                    size="lg"
                    asChild
                  >
                    <Link href="/register">Start Pro Trial</Link>
                  </Button>
                </CardFooter>
              </Card>

              {/* Enterprise Plan */}
              <Card className="group relative flex flex-col overflow-hidden border-2 transition-all duration-300">
                <CardHeader className="space-y-2 border-b">
                  <CardTitle className="text-3xl font-medium">Enterprise</CardTitle>
                  <div className="flex items-baseline">
                    <span className="text-4xl font-bold tracking-tight lg:text-5xl">$99</span>
                    <span className="text-muted-foreground text-lg">/month</span>
                  </div>
                  <p className="text-muted-foreground text-sm">For large organizations</p>
                </CardHeader>
                <CardContent className="flex-1 pt-6">
                  <p className="text-muted-foreground mb-4 text-sm font-medium">
                    Everything in Pro, plus:
                  </p>
                  <ul className="space-y-3">
                    {[
                      "Unlimited team members",
                      "Advanced workflow automation",
                      "Custom integrations & API",
                      "White-label solutions",
                      "Dedicated account manager",
                      "24/7 phone support",
                      "Custom contracts & SLA",
                    ].map((feature, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <div className="bg-primary/15 flex items-center justify-center rounded-full p-1">
                          <Check className="text-primary size-3 stroke-2" />
                        </div>
                        <span className="text-sm">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
                <CardFooter>
                  <Button
                    variant="outline"
                    className="hover:bg-muted/50 h-12 w-full text-base font-medium transition-all duration-200"
                    size="lg"
                    asChild
                  >
                    <Link href="#contact">Contact Sales</Link>
                  </Button>
                </CardFooter>
              </Card>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section id="faq" className="w-full py-20 md:py-32">
          <div className="container mx-auto px-4 md:px-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="mb-12 flex flex-col items-center justify-center space-y-4 text-center"
            >
              <Badge
                className="rounded-full px-4 py-1.5 text-sm font-medium shadow-sm"
                variant="secondary"
              >
                <span className="text-primary mr-1">✦</span> FAQ
              </Badge>
              <h2 className="from-foreground to-foreground/80 bg-gradient-to-r bg-clip-text text-3xl font-bold tracking-tight text-transparent md:text-4xl">
                Frequently Asked Questions
              </h2>
              <p className="text-muted-foreground max-w-[800px] md:text-lg">
                Find answers to common questions about DisPost.
              </p>
            </motion.div>

            <div className="mx-auto max-w-3xl">
              <Accordion type="single" collapsible className="w-full">
                {[
                  {
                    question: "What social media platforms does DisPost support?",
                    answer: "DisPost supports all major social media platforms including Instagram, Twitter, Facebook, LinkedIn, TikTok, YouTube, Pinterest, and many more. We continuously add support for new platforms based on user feedback."
                  },
                  {
                    question: "Is there a free trial for Pro plans?",
                    answer: "Yes! We offer a 14-day free trial for all Pro plans. No credit card required to start your trial. You can cancel anytime before the trial ends without any charges."
                  },
                  {
                    question: "How secure is my social media data?",
                    answer: "We take security very seriously. All data is encrypted in transit and at rest. We use industry-standard OAuth authentication and never store your social media passwords. Your data is protected with enterprise-grade security measures."
                  },
                  {
                    question: "Can I schedule posts for different time zones?",
                    answer: "Absolutely! DisPost automatically handles time zones for you. You can schedule posts for optimal times in your audience's local time zones, and our AI recommendations help you find the best posting times for maximum engagement."
                  },
                  {
                    question: "What happens if I cancel my subscription?",
                    answer: "You can cancel your subscription anytime. You'll retain access to Pro features until the end of your billing period, then your account will automatically switch to the Free plan. All your content and analytics history will be preserved."
                  },
                  {
                    question: "Do you offer custom enterprise solutions?",
                    answer: "Yes! Our Enterprise plan includes custom integrations, white-label solutions, dedicated account management, and custom contracts. Contact our sales team to discuss your specific requirements."
                  }
                ].map((faq, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.3, delay: i * 0.05 }}
                  >
                    <AccordionItem value={`item-${i}`} className="border-border/40 group border-b py-2">
                      <AccordionTrigger className="group-hover:text-primary text-left font-medium transition-colors hover:no-underline">
                        {faq.question}
                      </AccordionTrigger>
                      <AccordionContent className="text-muted-foreground">
                        {faq.answer}
                      </AccordionContent>
                    </AccordionItem>
                  </motion.div>
                ))}
              </Accordion>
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
              <h2 className="from-foreground to-foreground/80 bg-gradient-to-r bg-clip-text text-3xl font-bold tracking-tight text-transparent md:text-4xl mb-4">
                Ready to Transform Your Social Media?
              </h2>
              <p className="text-muted-foreground text-lg mb-8 max-w-2xl mx-auto">
                Join thousands of creators and businesses who trust DisPost to manage their social media presence.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" className="px-8 h-12 rounded-full" asChild>
                  <Link href="/register">
                    Start Free Trial
                    <ArrowRight className="ml-2 size-4" />
                  </Link>
                </Button>
                <Button size="lg" variant="outline" className="px-8 h-12 rounded-full" asChild>
                  <Link href="#contact">Contact Sales</Link>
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
                <li><Link href="#features" className="hover:text-foreground transition-colors">Features</Link></li>
                <li><Link href="#pricing" className="hover:text-foreground transition-colors">Pricing</Link></li>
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
