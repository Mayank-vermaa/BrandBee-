import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { Label } from "./ui/label";
import { Badge } from "./ui/badge";
import { Mail, Phone, MapPin, Clock, ArrowRight, MessageCircle, Zap } from "lucide-react";

export function Contact() {
  const contactInfo = [
    {
      icon: <MessageCircle className="w-5 h-5" />,
      label: "WhatsApp",
      value: "+91 98765 43210",
      href: "https://wa.me/919876543210",
      primary: true
    },
    {
      icon: <Mail className="w-5 h-5" />,
      label: "Email",
      value: "hello@brandbee.in",
      href: "mailto:hello@brandbee.in"
    },
    {
      icon: <Phone className="w-5 h-5" />,
      label: "Phone",
      value: "+91 98765 43210",
      href: "tel:+919876543210"
    },
    {
      icon: <Clock className="w-5 h-5" />,
      label: "Support Hours",
      value: "Mon - Sat: 9AM - 7PM IST",
      href: null
    }
  ];

  const services = [
    "Free Audit Report",
    "Branding & Identity", 
    "Website & Online Presence",
    "Digital Marketing",
    "CRM & Automation",
    "Analytics & Growth Insights",
    "General Inquiry"
  ];

  return (
    <section id="contact" className="py-16 lg:py-24">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center space-y-4 mb-16">
          <Badge variant="outline" className="w-fit mx-auto">Get In Touch</Badge>
          <h2 className="text-3xl lg:text-5xl font-bold">Ready to Grow Your Business?</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Whether you want to start with a free audit or have specific questions about growing your business, we're here to help. Contact us in your preferred way.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-12">
          {/* Contact Form */}
          <div className="lg:col-span-2">
            <Card className="border-0 shadow-lg">
              <CardHeader>
                <CardTitle>Send us a message</CardTitle>
                <p className="text-sm text-muted-foreground">
                  Or get your free audit report first by clicking the button below
                </p>
                <Button 
                  className="w-full group mb-4" 
                  onClick={() => document.getElementById('audit')?.scrollIntoView({ behavior: 'smooth' })}
                >
                  <Zap className="mr-2 w-4 h-4" />
                  Get Free Audit Instead
                  <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Button>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">Full Name</Label>
                    <Input id="name" placeholder="John Doe" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Email Address</Label>
                    <Input id="email" type="email" placeholder="john@example.com" />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="company">Business Name</Label>
                    <Input id="company" placeholder="Your Business Name" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone">WhatsApp Number</Label>
                    <Input id="phone" placeholder="+91 98765 43210" />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label>Service Interested In</Label>
                  <div className="flex flex-wrap gap-2">
                    {services.map((service, index) => (
                      <Badge 
                        key={index} 
                        variant="outline" 
                        className="cursor-pointer hover:bg-primary hover:text-primary-foreground transition-colors"
                      >
                        {service}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="budget">Project Budget</Label>
                  <Input id="budget" placeholder="$10,000 - $50,000" />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="message">Project Details</Label>
                  <Textarea 
                    id="message" 
                    placeholder="Tell us about your project, goals, and timeline..."
                    className="min-h-[120px]"
                  />
                </div>

                <Button size="lg" className="w-full group">
                  Send Message
                  <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Contact Information */}
          <div className="space-y-8">
            <Card className="border-0 shadow-lg">
              <CardHeader>
                <CardTitle>Contact Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {contactInfo.map((info, index) => (
                  <div key={index} className="flex items-start space-x-4">
                    <div className={`w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 ${
                      info.primary ? 'bg-primary text-primary-foreground' : 'bg-primary/10 text-primary'
                    }`}>
                      {info.icon}
                    </div>
                    <div>
                      <div className="font-medium text-sm text-muted-foreground">{info.label}</div>
                      {info.href ? (
                        <a 
                          href={info.href}
                          className={`transition-colors ${
                            info.primary 
                              ? 'text-primary font-medium hover:text-primary/80' 
                              : 'text-foreground hover:text-primary'
                          }`}
                          target={info.href.startsWith('https://wa.me') ? '_blank' : undefined}
                          rel={info.href.startsWith('https://wa.me') ? 'noopener noreferrer' : undefined}
                        >
                          {info.value}
                        </a>
                      ) : (
                        <div className="text-foreground">{info.value}</div>
                      )}
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg bg-primary text-primary-foreground">
              <CardContent className="p-6">
                <h3 className="font-semibold mb-4">Quick Response Guarantee</h3>
                <p className="text-sm text-primary-foreground/90 mb-4">
                  We respond to all inquiries within 24 hours. For urgent projects, call us directly for immediate assistance.
                </p>
                <Button variant="secondary" size="sm" className="w-full">
                  Schedule a Call
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}