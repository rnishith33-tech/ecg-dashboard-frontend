import { Button } from "@/components/ui/button";
import {
  Heart,
  AlertCircle,
  Users,
  FileText,
  Brain,
  Activity,
  Menu,
  X,
} from "lucide-react";
import { useState } from "react";

/**
 * CardiacAI Dashboard - Glassmorphism Medical UI
 * 
 * Design Philosophy:
 * - Layered depth through semi-transparent glass cards
 * - Animated gradient background (blue to purple)
 * - Frosted glass effect with backdrop blur
 * - Smooth hover animations and micro-interactions
 * - Premium, modern aesthetic for medical AI technology
 * 
 * Typography System:
 * - Display: Outfit (800 weight) - Premium headings
 * - Headings: Space Grotesk (700 weight) - Bold, geometric
 * - Body: Inter (400-600 weight) - Clean, readable
 * - Spacing: Generous line-height and margins for clarity
 * 
 * Card Design:
 * - Gradient borders with cyan, purple, and pink accents
 * - Multi-layer soft shadows for depth
 * - Smooth hover scaling (1.02x) with upward translation (-8px)
 * - Enhanced glow effects on interaction
 */

export default function Home() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const features = [
    {
      id: 1,
      title: "Real-Time ECG Monitoring",
      description: "Continuous heart rhythm monitoring with instant alerts",
      icon: Activity,
      delay: "stagger-1",
    },
    {
      id: 2,
      title: "AI Risk Detection",
      description: "Advanced AI algorithms detect cardiac risks early",
      icon: Brain,
      delay: "stagger-2",
    },
    {
      id: 3,
      title: "Emergency Alerts",
      description: "Immediate notifications for critical cardiac events",
      icon: AlertCircle,
      delay: "stagger-3",
    },
    {
      id: 4,
      title: "Doctor Collaboration",
      description: "Seamless sharing with healthcare professionals",
      icon: Users,
      delay: "stagger-4",
    },
    {
      id: 5,
      title: "Health Reports",
      description: "Comprehensive reports on cardiac health trends",
      icon: FileText,
      delay: "stagger-5",
    },
    {
      id: 6,
      title: "AI Health Assistant",
      description: "24/7 AI-powered health guidance and support",
      icon: Heart,
      delay: "stagger-6",
    },
  ];

  return (
    <div className="min-h-screen bg-background text-foreground gradient-bg">
      {/* Navigation Bar */}
      <nav className="glass sticky top-0 z-50 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-500 to-purple-500 flex items-center justify-center">
                <Heart className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                CardiacAI
              </span>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-8">
              <a
                href="#"
                className="text-sm font-medium text-foreground/80 hover:text-cyan-400 transition-colors"
              >
                Dashboard
              </a>
              <a
                href="#"
                className="text-sm font-medium text-foreground/80 hover:text-cyan-400 transition-colors"
              >
                Profile
              </a>
              <a
                href="#"
                className="text-sm font-medium text-foreground/80 hover:text-cyan-400 transition-colors"
              >
                AI Assistant
              </a>
            </div>

            {/* Desktop Logout Button */}
            <div className="hidden md:block">
              <Button
                variant="outline"
                className="border-cyan-500/50 text-cyan-400 hover:bg-cyan-500/10 hover:text-cyan-300"
              >
                Logout
              </Button>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 hover:bg-white/10 rounded-lg transition-colors"
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div className="md:hidden pb-4 border-t border-white/10 pt-4">
              <div className="flex flex-col gap-3">
                <a
                  href="#"
                  className="text-sm font-medium text-foreground/80 hover:text-cyan-400 transition-colors px-2 py-1"
                >
                  Dashboard
                </a>
                <a
                  href="#"
                  className="text-sm font-medium text-foreground/80 hover:text-cyan-400 transition-colors px-2 py-1"
                >
                  Profile
                </a>
                <a
                  href="#"
                  className="text-sm font-medium text-foreground/80 hover:text-cyan-400 transition-colors px-2 py-1"
                >
                  AI Assistant
                </a>
                <Button
                  variant="outline"
                  className="border-cyan-500/50 text-cyan-400 hover:bg-cyan-500/10 hover:text-cyan-300 w-full mt-2"
                >
                  Logout
                </Button>
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative py-24 px-4 sm:px-6 lg:px-8 overflow-hidden">
        {/* Background Image */}
        <div
          className="absolute inset-0 -z-10 opacity-40"
          style={{
            backgroundImage:
              "url('https://d2xsxph8kpxj0f.cloudfront.net/310519663659771166/83EkvE6KTZgKSZMEzym5wd/cardiac-hero-gradient-KeB8y3Ho6yqPgQBRiL2S9q.webp')",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />

        <div className="max-w-7xl mx-auto text-center">
          <div className="animate-fade-in-up">
            <h1 className="display-font text-5xl sm:text-6xl lg:text-7xl mb-8 leading-tight">
              <span className="bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                Powerful Features
              </span>
            </h1>
            <p className="subtitle text-lg sm:text-xl max-w-3xl mx-auto mb-12">
              Advanced AI-powered cardiac monitoring and health management system designed for modern healthcare professionals. Experience the future of personalized cardiac care with cutting-edge technology.
            </p>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 border-t border-white/10">
        <div className="max-w-7xl mx-auto">
          {/* Section Heading */}
          <div className="mb-16">
            <h2 className="section-title text-center">
              <span className="bg-gradient-to-r from-cyan-300 to-purple-300 bg-clip-text text-transparent">
                Core Capabilities
              </span>
            </h2>
            <p className="subtitle text-center max-w-2xl mx-auto">
              Comprehensive suite of features designed to revolutionize cardiac care monitoring
            </p>
          </div>

          {/* Features Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature) => {
              const IconComponent = feature.icon;
              return (
                <div
                  key={feature.id}
                  className={`feature-card p-8 animate-fade-in-up ${feature.delay} flex flex-col h-full`}
                >
                  {/* Icon Container */}
                  <div className="icon-container mb-6">
                    <IconComponent className="w-6 h-6 text-cyan-400" />
                  </div>

                  {/* Title */}
                  <h3 className="card-title text-lg sm:text-xl mb-3 text-foreground group-hover:text-cyan-300 transition-colors">
                    {feature.title}
                  </h3>

                  {/* Description */}
                  <p className="text-sm sm:text-base text-foreground/60 transition-colors leading-relaxed flex-grow">
                    {feature.description}
                  </p>

                  {/* Hover Accent Line */}
                  <div className="mt-6 h-0.5 w-0 bg-gradient-to-r from-cyan-400 to-purple-400 transition-all duration-300 group-hover:w-full" />
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 border-t border-white/10">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="section-title mb-6">
            Ready to Transform Your Cardiac Care?
          </h2>
          <p className="subtitle text-lg mb-12 max-w-2xl mx-auto">
            Join healthcare professionals worldwide using CardiacAI for advanced patient monitoring and AI-powered insights that save lives.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button className="bg-gradient-to-r from-cyan-500 to-purple-500 hover:from-cyan-600 hover:to-purple-600 text-white border-0 px-8 py-6 text-base font-semibold rounded-lg transition-all duration-300 hover:shadow-lg hover:shadow-cyan-500/30">
              Get Started
            </Button>
            <Button
              variant="outline"
              className="border-cyan-500/50 text-cyan-400 hover:bg-cyan-500/10 px-8 py-6 text-base font-semibold rounded-lg transition-all duration-300"
            >
              Learn More
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center text-foreground/60 text-sm">
          <p className="leading-relaxed">
            &copy; 2026 CardiacAI. All rights reserved. | Privacy Policy | Terms of Service
          </p>
        </div>
      </footer>
    </div>
  );
}
