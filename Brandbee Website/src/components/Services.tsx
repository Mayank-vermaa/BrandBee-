import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Separator } from "./ui/separator";
import { 
  Search, 
  Palette, 
  Globe, 
  Megaphone, 
  Monitor, 
  Shield, 
  Brain, 
  Blocks, 
  Cloud, 
  Lightbulb,
  ArrowRight,
  CheckCircle,
  Zap,
  TrendingUp,
  Target
} from "lucide-react";

export function Services() {
  const serviceCategories = [
    {
      icon: <Search className="w-8 h-8" />,
      title: "Digital Audit & Strategy",
      subtitle: "Entry Point Service",
      description: "Comprehensive assessment to diagnose gaps & create your digital roadmap.",
      phase: "Phase I",
      priceRange: "₹8,000 - ₹15,000",
      features: [
        "Digital presence assessment",
        "Competitor benchmarking", 
        "AI-powered growth forecast",
        "Strategic roadmap: Digitize → Market → Scale"
      ],
      color: "bg-blue-500/10 text-blue-600"
    },
    {
      icon: <Palette className="w-8 h-8" />,
      title: "Branding & Identity Design",
      subtitle: "Brand Foundation",
      description: "Creating a strong, consistent brand identity that stands out.",
      phase: "Phase I",
      priceRange: "₹15,000 - ₹25,000",
      features: [
        "Logo & visual identity system",
        "Color palette & typography",
        "Social media starter kit",
        "Brand guideline handbook"
      ],
      color: "bg-purple-500/10 text-purple-600"
    },
    {
      icon: <Globe className="w-8 h-8" />,
      title: "Digital Presence & Platforms", 
      subtitle: "Online Foundation",
      description: "Professional, discoverable, and scalable online identity.",
      phase: "Phase I",
      priceRange: "₹20,000 - ₹35,000",
      features: [
        "Responsive websites (landing, corporate, e-commerce)",
        "Google Business Profile setup",
        "Domain, hosting & SSL management",
        "Mobile-first, SEO-ready builds"
      ],
      color: "bg-green-500/10 text-green-600"
    },
    {
      icon: <Megaphone className="w-8 h-8" />,
      title: "Growth Marketing & Engagement",
      subtitle: "Customer Acquisition",
      description: "Driving awareness, leads, and conversions through multiple channels.",
      phase: "Phase II",
      priceRange: "₹25,000 - ₹50,000",
      features: [
        "SEO optimization (on-page, off-page, local)",
        "Paid Ads (Google, Meta, LinkedIn)",
        "Social media management & content",
        "Marketing automation (WhatsApp, email)"
      ],
      color: "bg-orange-500/10 text-orange-600"
    },
    {
      icon: <Monitor className="w-8 h-8" />,
      title: "Personal Brand Manager (PBM) SaaS",
      subtitle: "Centralized Digital Cockpit",
      description: "Transform your MSME with an all-in-one business management platform.",
      phase: "Phase II",
      priceRange: "₹8,000 - ₹15,000/month",
      features: [
        "Dashboard with sales pipeline & analytics",
        "Service tracker (branding, website, CRM progress)",
        "BrandBee Coins wallet (loyalty system)",
        "AI-powered business assistant integration"
      ],
      color: "bg-indigo-500/10 text-indigo-600",
      popular: true
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: "Cybersecurity Solutions",
      subtitle: "Digital Protection",
      description: "Protecting businesses from digital threats with comprehensive security.",
      phase: "Phase II",
      priceRange: "₹12,000 - ₹30,000",
      features: [
        "Website & application security audits",
        "SSL, firewall, anti-malware setup",
        "Backup & disaster recovery plans",
        "Employee awareness training"
      ],
      color: "bg-red-500/10 text-red-600"
    },
    {
      icon: <Brain className="w-8 h-8" />,
      title: "AI & Machine Learning Consulting",
      subtitle: "Intelligence Integration",
      description: "Making AI accessible for MSMEs & enterprises with practical solutions.",
      phase: "Phase III",
      priceRange: "₹50,000 - ₹2,00,000",
      features: [
        "AI-powered chatbots (multilingual, WhatsApp/web)",
        "Predictive analytics (sales, demand, churn)",
        "Computer vision (inventory, footfall analysis)",
        "AI content generation & Voice AI"
      ],
      color: "bg-cyan-500/10 text-cyan-600"
    },
    {
      icon: <Blocks className="w-8 h-8" />,
      title: "Blockchain & Web3 Solutions",
      subtitle: "Future Technology",
      description: "Bringing trust, transparency, and innovation to your business.",
      phase: "Phase III",
      priceRange: "₹75,000 - ₹3,00,000",
      features: [
        "Loyalty tokens (BrandBee Coins 2.0)",
        "Blockchain-based supply chain solutions",
        "Smart contracts (secure agreements)",
        "Decentralized document management"
      ],
      color: "bg-violet-500/10 text-violet-600"
    },
    {
      icon: <Cloud className="w-8 h-8" />,
      title: "Cloud & Infrastructure Services",
      subtitle: "Scalable Infrastructure",
      description: "Enabling scalability and reliability for growing businesses.",
      phase: "Phase III",
      priceRange: "₹40,000 - ₹1,50,000",
      features: [
        "Cloud migration (AWS, GCP, Azure)",
        "DevOps & CI/CD automation",
        "SaaS deployment for SMEs",
        "Cost optimization consulting"
      ],
      color: "bg-teal-500/10 text-teal-600"
    },
    {
      icon: <Lightbulb className="w-8 h-8" />,
      title: "Advanced Consulting",
      subtitle: "Enterprise Innovation",
      description: "Long-term innovation and enterprise-focused transformation.",
      phase: "Phase III",
      priceRange: "₹2,00,000 - ₹5,00,000+",
      features: [
        "IoT-enabled smart business solutions",
        "Digital twins for manufacturing & logistics",
        "Enterprise AI consulting",
        "Industry-specific transformation programs"
      ],
      color: "bg-amber-500/10 text-amber-600"
    }
  ];

  const phases = [
    {
      title: "Phase I: Digitize",
      subtitle: "Foundation & Entry",
      description: "Build your digital foundation with essential branding, website, and audit services.",
      priceRange: "₹15,000 - ₹30,000",
      services: ["Audit", "Branding", "Website", "Basic CRM"],
      color: "border-green-200 bg-green-50"
    },
    {
      title: "Phase II: Market", 
      subtitle: "Growth & Engagement",
      description: "Scale your reach with marketing, automation, and security solutions.",
      priceRange: "₹50,000 - ₹1,50,000",
      services: ["Marketing", "SEO", "PBM Lite", "Cybersecurity"],
      color: "border-primary bg-primary/5",
      popular: true
    },
    {
      title: "Phase III: Scale",
      subtitle: "Enterprise & Innovation", 
      description: "Advanced technology integration for enterprise-level growth.",
      priceRange: "₹2,00,000 - ₹5,00,000+",
      services: ["AI Consulting", "Blockchain", "Cloud", "Advanced Security"],
      color: "border-purple-200 bg-purple-50"
    }
  ];

  return (
    <section id="services" className="py-16 lg:py-24 bg-muted/30">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Header */}
        <div className="text-center space-y-4 mb-16">
          <Badge variant="outline" className="w-fit mx-auto">
            <Zap className="w-4 h-4 mr-2" />
            Enterprise-Grade Services
          </Badge>
          <h2 className="text-3xl lg:text-5xl font-bold">
            Complete Technology Consulting
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            From small business digitization to enterprise AI implementation. 
            BrandBee offers comprehensive technology consulting services structured like leading firms.
          </p>
        </div>

        {/* Phase Overview */}
        <div className="grid md:grid-cols-3 gap-6 mb-16">
          {phases.map((phase, index) => (
            <Card key={index} className={`${phase.color} border-2 relative`}>
              {phase.popular && (
                <Badge className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-primary text-primary-foreground">
                  Most Popular
                </Badge>
              )}
              <CardHeader>
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-primary-foreground text-sm font-bold">
                    {index + 1}
                  </div>
                  <div>
                    <CardTitle className="text-lg">{phase.title}</CardTitle>
                    <p className="text-sm text-muted-foreground">{phase.subtitle}</p>
                  </div>
                </div>
                <CardDescription>{phase.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="text-primary font-semibold">{phase.priceRange}</div>
                  <div className="flex flex-wrap gap-1">
                    {phase.services.map((service, serviceIndex) => (
                      <Badge key={serviceIndex} variant="secondary" className="text-xs">
                        {service}
                      </Badge>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Detailed Services */}
        <div className="space-y-8 mb-16">
          <div className="text-center">
            <h3 className="text-2xl font-bold mb-2">Comprehensive Service Portfolio</h3>
            <p className="text-muted-foreground">Professional consulting services designed for every business stage</p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {serviceCategories.map((service, index) => (
              <Card key={index} className={`group hover:shadow-lg transition-all duration-300 border-0 bg-background relative ${service.popular ? 'ring-2 ring-primary' : ''}`}>
                {service.popular && (
                  <Badge className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-primary text-primary-foreground">
                    Featured
                  </Badge>
                )}
                <CardHeader className="space-y-4">
                  <div className="flex items-start justify-between">
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${service.color} transition-colors`}>
                      {service.icon}
                    </div>
                    <Badge variant="outline" className="text-xs">
                      {service.phase}
                    </Badge>
                  </div>
                  <div>
                    <CardTitle className="text-lg mb-1">{service.title}</CardTitle>
                    <p className="text-sm text-muted-foreground mb-2">{service.subtitle}</p>
                    <CardDescription className="text-sm mb-3">
                      {service.description}
                    </CardDescription>
                    <div className="text-primary font-semibold">{service.priceRange}</div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <ul className="space-y-2">
                    {service.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-start text-sm text-muted-foreground">
                        <CheckCircle className="w-4 h-4 text-primary mr-2 mt-0.5 flex-shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <Button 
                    variant={service.popular ? "default" : "outline"} 
                    className="w-full group"
                    onClick={() => document.getElementById('audit')?.scrollIntoView({ behavior: 'smooth' })}
                  >
                    Get Consultation
                    <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        <Separator className="my-16" />

        {/* Why Choose BrandBee */}
        <div className="text-center space-y-8">
          <h3 className="text-2xl font-bold">Why Enterprises & MSMEs Choose BrandBee</h3>
          <div className="grid md:grid-cols-4 gap-6 max-w-5xl mx-auto">
            <div className="space-y-3">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center text-primary mx-auto">
                <TrendingUp className="w-6 h-6" />
              </div>
              <h4 className="font-semibold">Proven Results</h4>
              <p className="text-sm text-muted-foreground">500+ MSMEs transformed with 3x average growth</p>
            </div>
            <div className="space-y-3">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center text-primary mx-auto">
                <Brain className="w-6 h-6" />
              </div>
              <h4 className="font-semibold">AI-Powered</h4>
              <p className="text-sm text-muted-foreground">Cutting-edge AI technology for smarter business decisions</p>
            </div>
            <div className="space-y-3">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center text-primary mx-auto">
                <Target className="w-6 h-6" />
              </div>
              <h4 className="font-semibold">Scalable Solutions</h4>
              <p className="text-sm text-muted-foreground">From startup to enterprise - solutions that grow with you</p>
            </div>
            <div className="space-y-3">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center text-primary mx-auto">
                <Shield className="w-6 h-6" />
              </div>
              <h4 className="font-semibold">Enterprise Security</h4>
              <p className="text-sm text-muted-foreground">Bank-grade security and compliance for all business sizes</p>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center mt-16">
          <Card className="max-w-2xl mx-auto bg-primary/5 border-primary/20">
            <CardHeader>
              <CardTitle className="text-xl">Ready to Transform Your Business?</CardTitle>
              <CardDescription>
                Start with a free AI-powered audit to identify opportunities for growth
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button 
                size="lg" 
                className="bg-primary hover:bg-primary/90"
                onClick={() => document.getElementById('audit')?.scrollIntoView({ behavior: 'smooth' })}
              >
                <Zap className="mr-2 w-4 h-4" />
                Get Free AI Audit Report
                <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}