import { Button } from "./ui/button";
import { ArrowRight, Play, Zap, TrendingUp, Users, BarChart3 } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

interface HeroProps {
  onDashboardClick?: () => void;
}

export function Hero({ onDashboardClick }: HeroProps) {
  return (
    <section id="home" className="pt-16 lg:pt-24 pb-16 lg:pb-24">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <div className="inline-flex items-center px-3 py-1 rounded-full bg-accent text-accent-foreground">
                <Zap className="w-4 h-4 mr-2" />
                <span>AI-Powered Growth for MSMEs</span>
              </div>
              <h1 className="text-4xl lg:text-6xl font-bold leading-tight">
                Grow Your Small Business with{" "}
                <span className="text-primary">AI-Powered</span> Solutions
              </h1>
              <p className="text-lg text-muted-foreground max-w-lg">
                Get a free AI audit report and discover exactly what your business needs to attract more customers and increase revenue. Simple, affordable, and designed specifically for small businesses.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="group bg-primary hover:bg-primary/90">
                <Zap className="mr-2 w-4 h-4" />
                Get Free AI Audit Report
                <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Button>
              <div className="flex gap-2">
                {onDashboardClick && (
                  <Button variant="outline" size="lg" className="group" onClick={onDashboardClick}>
                    <BarChart3 className="mr-2 w-4 h-4" />
                    View Dashboard
                  </Button>
                )}
                <Button variant="outline" size="lg" className="group">
                  <Play className="mr-2 w-4 h-4" />
                  Demo
                </Button>
              </div>
            </div>

            {/* Trust Indicators */}
            <div className="flex flex-wrap items-center gap-6 pt-6 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <span>100% Free Audit</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <span>5-Minute Setup</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <span>Hindi + English Support</span>
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-8 pt-8 border-t border-border">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <Users className="w-4 h-4 text-primary" />
                  <div className="text-2xl font-bold text-primary">500+</div>
                </div>
                <div className="text-sm text-muted-foreground">MSMEs Helped</div>
              </div>
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <TrendingUp className="w-4 h-4 text-primary" />
                  <div className="text-2xl font-bold text-primary">3x</div>
                </div>
                <div className="text-sm text-muted-foreground">Average Growth</div>
              </div>
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <Zap className="w-4 h-4 text-primary" />
                  <div className="text-2xl font-bold text-primary">AI</div>
                </div>
                <div className="text-sm text-muted-foreground">Powered Reports</div>
              </div>
            </div>
          </div>

          {/* Image */}
          <div className="relative">
            <div className="relative rounded-2xl overflow-hidden">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1631038506857-6c970dd9ba02?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjcmVhdGl2ZSUyMHRlYW0lMjB3b3JraW5nJTIwbW9kZXJuJTIwb2ZmaWNlfGVufDF8fHx8MTc1ODMxNzY5NXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Small business owners using AI-powered tools"
                className="w-full h-[400px] lg:h-[500px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
            </div>
            
            {/* Floating elements */}
            <div className="absolute -top-4 -right-4 w-16 h-16 bg-primary rounded-full flex items-center justify-center text-primary-foreground shadow-lg">
              <Zap className="w-8 h-8" />
            </div>
            <div className="absolute -bottom-4 -left-4 w-20 h-20 bg-accent rounded-xl flex items-center justify-center shadow-lg">
              <TrendingUp className="w-8 h-8 text-accent-foreground" />
            </div>
            
            {/* Floating success badge */}
            <div className="absolute top-4 left-4 bg-background/95 backdrop-blur-sm px-3 py-2 rounded-lg shadow-lg border">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                <span className="text-sm font-medium">Free Audit Available</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}