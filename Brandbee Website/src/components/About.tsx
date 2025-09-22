import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Card, CardContent } from "./ui/card";
import { Heart, Users, Zap, Target, CheckCircle, TrendingUp } from "lucide-react";

export function About() {
  const values = [
    {
      icon: <Heart className="w-6 h-6" />,
      title: "MSME First",
      description: "Everything we do is designed specifically for small and medium businesses."
    },
    {
      icon: <Zap className="w-6 h-6" />,
      title: "AI-Powered",
      description: "We use advanced AI to make business growth accessible and affordable."
    },
    {
      icon: <Users className="w-6 h-6" />,
      title: "Personal Touch",
      description: "Despite using AI, we believe in personal relationships and support."
    },
    {
      icon: <Target className="w-6 h-6" />,
      title: "Results Focused",
      description: "We measure our success by the growth of your business."
    }
  ];

  const achievements = [
    {
      number: "500+",
      label: "MSMEs Helped",
      description: "Small businesses we've helped grow"
    },
    {
      number: "3x",
      label: "Average Growth",
      description: "Revenue increase for our clients"
    },
    {
      number: "15 Days",
      label: "Average Setup",
      description: "Time to see first results"
    },
    {
      number: "98%",
      label: "Satisfaction",
      description: "Client happiness rate"
    }
  ];

  const whyDifferent = [
    "Built specifically for Indian MSMEs",
    "Affordable pricing that fits small business budgets",
    "Hindi and English support",
    "AI-powered insights without the complexity",
    "Quick implementation and results",
    "Personal support team that understands your challenges"
  ];

  return (
    <section id="about" className="py-16 lg:py-24">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Header */}
        <div className="text-center space-y-4 mb-16">
          <Badge variant="outline" className="w-fit mx-auto">About BrandBee</Badge>
          <h2 className="text-3xl lg:text-5xl font-bold">
            We're on a mission to help every small business succeed
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            BrandBee was created because we believe every small business deserves access to powerful growth tools, not just large corporations.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center mb-16">
          {/* Story */}
          <div className="space-y-6">
            <h3 className="text-2xl font-bold">Our Story</h3>
            <div className="space-y-4 text-muted-foreground">
              <p>
                Started in 2023, BrandBee was born from a simple observation: small businesses in India were struggling to compete online, not because they lacked talent or passion, but because they couldn't access the same tools that big companies use.
              </p>
              <p>
                We decided to change that. By combining AI technology with deep understanding of MSME challenges, we created a platform that gives small businesses superpowers.
              </p>
              <p>
                Today, we're proud to help over 500 small businesses across India grow their revenue, manage customers better, and compete effectively in the digital world.
              </p>
            </div>
          </div>

          {/* Achievements */}
          <div className="grid grid-cols-2 gap-6">
            {achievements.map((achievement, index) => (
              <Card key={index} className="text-center p-6 border-0 shadow-lg">
                <CardContent className="space-y-2 p-0">
                  <div className="text-3xl font-bold text-primary">{achievement.number}</div>
                  <div className="font-semibold">{achievement.label}</div>
                  <div className="text-sm text-muted-foreground">{achievement.description}</div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Values */}
        <div className="mb-16">
          <h3 className="text-2xl font-bold text-center mb-8">Our Core Values</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div key={index} className="text-center space-y-4">
                <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center text-primary mx-auto">
                  {value.icon}
                </div>
                <div>
                  <h4 className="font-semibold mb-2">{value.title}</h4>
                  <p className="text-sm text-muted-foreground">{value.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Why Different */}
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h3 className="text-2xl font-bold">Why BrandBee is Different</h3>
            <div className="space-y-3">
              {whyDifferent.map((point, index) => (
                <div key={index} className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                  <span className="text-muted-foreground">{point}</span>
                </div>
              ))}
            </div>
            <Button size="lg" className="group">
              Get Your Free Audit
              <TrendingUp className="ml-2 w-4 h-4 group-hover:scale-110 transition-transform" />
            </Button>
          </div>

          <Card className="p-8 bg-primary text-primary-foreground border-0">
            <div className="space-y-6">
              <div className="w-16 h-16 bg-primary-foreground/20 rounded-2xl flex items-center justify-center">
                <Zap className="w-8 h-8" />
              </div>
              <div>
                <h3 className="text-xl font-bold mb-4">Our Promise to You</h3>
                <p className="text-primary-foreground/90 mb-6">
                  We promise to treat your business growth as seriously as you do. Every recommendation, every tool, and every strategy is designed with one goal: helping your business succeed.
                </p>
                <div className="space-y-3 text-sm">
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4" />
                    <span>No hidden costs or surprises</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4" />
                    <span>Results within 30 days or your money back</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4" />
                    <span>Personal support when you need it</span>
                  </div>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
}