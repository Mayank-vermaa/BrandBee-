import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Checkbox } from "./ui/checkbox";
import { RadioGroup, RadioGroupItem } from "./ui/radio-group";
import { Badge } from "./ui/badge";
import { Zap, Shield, Clock, Gift, ArrowRight, CheckCircle } from "lucide-react";
import { useState } from "react";

export function AuditForm() {
  const [formData, setFormData] = useState({
    businessName: "",
    ownerName: "",
    phone: "",
    email: "",
    businessType: "",
    businessSize: "",
    currentChallenges: [],
    hasWebsite: "",
    usesSocialMedia: "",
    currentMarketing: ""
  });

  const [isSubmitted, setIsSubmitted] = useState(false);

  const businessTypes = [
    "Restaurant/Food",
    "Retail Store",
    "Coaching/Education",
    "Healthcare/Clinic",
    "Professional Services",
    "Manufacturing",
    "Other"
  ];

  const challenges = [
    "Getting more customers",
    "Online presence",
    "Social media marketing",
    "Customer management",
    "Payment collection",
    "Competitor analysis",
    "Brand recognition",
    "Cost management"
  ];

  const handleChallengeChange = (challenge: string, checked: boolean) => {
    if (checked) {
      setFormData(prev => ({
        ...prev,
        currentChallenges: [...prev.currentChallenges, challenge]
      }));
    } else {
      setFormData(prev => ({
        ...prev,
        currentChallenges: prev.currentChallenges.filter(c => c !== challenge)
      }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Here you would normally send the data to your backend
    console.log("Form submitted:", formData);
    setIsSubmitted(true);
  };

  if (isSubmitted) {
    return (
      <section id="audit" className="py-16 lg:py-24">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="max-w-2xl mx-auto text-center space-y-8">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto">
              <CheckCircle className="w-10 h-10 text-green-600" />
            </div>
            <div className="space-y-4">
              <h2 className="text-3xl font-bold">Thank You! Your Audit is Being Prepared</h2>
              <p className="text-lg text-muted-foreground">
                Our AI is analyzing your business details and preparing a customized growth report.
              </p>
            </div>
            <div className="bg-accent/50 rounded-xl p-6 space-y-4">
              <h3 className="font-semibold">What happens next?</h3>
              <div className="space-y-3 text-sm text-muted-foreground">
                <div className="flex items-center gap-3">
                  <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center text-primary-foreground text-xs">1</div>
                  <span>AI analyzes your business (2-3 minutes)</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center text-primary-foreground text-xs">2</div>
                  <span>Personalized report sent to your WhatsApp & Email</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center text-primary-foreground text-xs">3</div>
                  <span>Optional: Free 15-min consultation call</span>
                </div>
              </div>
            </div>
            <Button size="lg" onClick={() => setIsSubmitted(false)}>
              Submit Another Audit
            </Button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="audit" className="py-16 lg:py-24 bg-muted/30">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center space-y-4 mb-12">
          <Badge variant="outline" className="w-fit mx-auto bg-primary/10 text-primary border-primary/20">
            <Zap className="w-4 h-4 mr-2" />
            Free AI Business Audit
          </Badge>
          <h2 className="text-3xl lg:text-5xl font-bold">Get Your Free Business Growth Report</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Answer a few quick questions and get a personalized AI-powered report with specific recommendations to grow your business.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-12 max-w-6xl mx-auto">
          {/* Benefits */}
          <div className="space-y-6">
            <h3 className="font-semibold">What you'll get:</h3>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center text-primary flex-shrink-0">
                  <Zap className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="font-medium">AI-Powered Analysis</h4>
                  <p className="text-sm text-muted-foreground">Comprehensive business audit using advanced AI</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center text-primary flex-shrink-0">
                  <Gift className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="font-medium">Customized Recommendations</h4>
                  <p className="text-sm text-muted-foreground">Specific action plan for your business type</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center text-primary flex-shrink-0">
                  <Clock className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="font-medium">Quick & Easy</h4>
                  <p className="text-sm text-muted-foreground">Report delivered in 5 minutes via WhatsApp</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center text-primary flex-shrink-0">
                  <Shield className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="font-medium">100% Free & Secure</h4>
                  <p className="text-sm text-muted-foreground">No payment required, data is secure</p>
                </div>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-2">
            <Card className="border-0 shadow-lg">
              <CardHeader>
                <CardTitle>Business Information</CardTitle>
                <CardDescription>
                  This helps us create a personalized report for your business
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Basic Info */}
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="businessName">Business Name *</Label>
                      <Input 
                        id="businessName" 
                        placeholder="e.g., Sharma Restaurant"
                        value={formData.businessName}
                        onChange={(e) => setFormData(prev => ({ ...prev, businessName: e.target.value }))}
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="ownerName">Your Name *</Label>
                      <Input 
                        id="ownerName" 
                        placeholder="e.g., Raj Sharma"
                        value={formData.ownerName}
                        onChange={(e) => setFormData(prev => ({ ...prev, ownerName: e.target.value }))}
                        required
                      />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="phone">WhatsApp Number *</Label>
                      <Input 
                        id="phone" 
                        placeholder="e.g., +91 98765 43210"
                        value={formData.phone}
                        onChange={(e) => setFormData(prev => ({ ...prev, phone: e.target.value }))}
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email">Email Address</Label>
                      <Input 
                        id="email" 
                        type="email"
                        placeholder="e.g., raj@example.com"
                        value={formData.email}
                        onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                      />
                    </div>
                  </div>

                  {/* Business Type */}
                  <div className="space-y-2">
                    <Label>Business Type *</Label>
                    <Select value={formData.businessType} onValueChange={(value) => setFormData(prev => ({ ...prev, businessType: value }))}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select your business type" />
                      </SelectTrigger>
                      <SelectContent>
                        {businessTypes.map((type) => (
                          <SelectItem key={type} value={type}>{type}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Business Size */}
                  <div className="space-y-3">
                    <Label>Business Size *</Label>
                    <RadioGroup 
                      value={formData.businessSize} 
                      onValueChange={(value) => setFormData(prev => ({ ...prev, businessSize: value }))}
                    >
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="solo" id="solo" />
                        <Label htmlFor="solo">Just me (Solo entrepreneur)</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="small" id="small" />
                        <Label htmlFor="small">2-10 employees</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="medium" id="medium" />
                        <Label htmlFor="medium">11-50 employees</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="large" id="large" />
                        <Label htmlFor="large">50+ employees</Label>
                      </div>
                    </RadioGroup>
                  </div>

                  {/* Current Challenges */}
                  <div className="space-y-3">
                    <Label>What are your biggest challenges? (Select all that apply)</Label>
                    <div className="grid grid-cols-2 gap-3">
                      {challenges.map((challenge) => (
                        <div key={challenge} className="flex items-center space-x-2">
                          <Checkbox 
                            id={challenge}
                            checked={formData.currentChallenges.includes(challenge)}
                            onCheckedChange={(checked) => handleChallengeChange(challenge, !!checked)}
                          />
                          <Label htmlFor={challenge} className="text-sm">{challenge}</Label>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Quick Questions */}
                  <div className="space-y-4">
                    <div className="space-y-3">
                      <Label>Do you have a website? *</Label>
                      <RadioGroup 
                        value={formData.hasWebsite} 
                        onValueChange={(value) => setFormData(prev => ({ ...prev, hasWebsite: value }))}
                      >
                        <div className="flex items-center space-x-2">
                          <RadioGroupItem value="yes" id="website-yes" />
                          <Label htmlFor="website-yes">Yes, I have a website</Label>
                        </div>
                        <div className="flex items-center space-x-2">
                          <RadioGroupItem value="no" id="website-no" />
                          <Label htmlFor="website-no">No, I don't have a website</Label>
                        </div>
                        <div className="flex items-center space-x-2">
                          <RadioGroupItem value="basic" id="website-basic" />
                          <Label htmlFor="website-basic">I have a basic Facebook/Instagram page only</Label>
                        </div>
                      </RadioGroup>
                    </div>
                  </div>

                  <Button type="submit" size="lg" className="w-full group">
                    <Zap className="mr-2 w-4 h-4" />
                    Get My Free AI Audit Report
                    <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </Button>

                  <p className="text-xs text-muted-foreground text-center">
                    By clicking above, you agree to receive your audit report via WhatsApp and email. 
                    We respect your privacy and won't spam you.
                  </p>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}