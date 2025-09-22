import { useState, useRef, useEffect } from "react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Separator } from "./ui/separator";
import { 
  MessageCircle, 
  X, 
  Send, 
  Bot, 
  User, 
  Zap, 
  ArrowRight,
  Phone,
  Mail,
  Calendar,
  FileText,
  Minimize2,
  Maximize2
} from "lucide-react";

interface Message {
  id: string;
  text: string;
  isBot: boolean;
  timestamp: Date;
  quickReplies?: string[];
  leadForm?: boolean;
}

interface LeadData {
  name: string;
  email: string;
  phone: string;
  business: string;
  service: string;
}

export function AIChatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "welcome",
      text: "Hello! I'm BrandBee AI Assistant 🐝\n\nI help small businesses grow with AI-powered solutions. How can I assist you today?",
      isBot: true,
      timestamp: new Date(),
      quickReplies: [
        "Free AI Audit",
        "Our Services", 
        "Pricing Info",
        "Schedule Call"
      ]
    }
  ]);
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [showLeadForm, setShowLeadForm] = useState(false);
  const [leadData, setLeadData] = useState<LeadData>({
    name: "", email: "", phone: "", business: "", service: ""
  });
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const chatContainerRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const predefinedResponses = {
    "free ai audit": {
      text: "🎯 Get Your FREE AI Audit Report!\n\nOur AI analyzes your:\n• Digital presence & branding\n• Website performance\n• Marketing effectiveness\n• Competitor analysis\n• Growth opportunities\n\n✅ 100% Free\n✅ 5-minute setup\n✅ Instant insights\n\nWould you like to start your audit now?",
      quickReplies: ["Start Audit", "Learn More", "Pricing"]
    },
    "our services": {
      text: "🚀 BrandBee's Complete Technology Consulting:\n\n📋 **Phase I: Digitize** (₹15k-30k)\n• Digital Audit & Strategy\n• Branding & Identity\n• Website Development\n\n📈 **Phase II: Market** (₹50k-1.5L)\n• Growth Marketing\n• AI-Powered CRM\n• Cybersecurity\n\n🎯 **Phase III: Scale** (₹2L-5L+)\n• AI & Machine Learning\n• Blockchain Solutions\n• Cloud Infrastructure\n\nWhich phase interests you most?",
      quickReplies: ["Phase I", "Phase II", "Phase III", "All Services"]
    },
    "pricing info": {
      text: "💰 **Flexible Pricing for Every Business:**\n\n🟢 **Starter Package** - ₹15,000\n• Free audit + Basic branding + Simple website\n\n🟡 **Growth Package** - ₹50,000\n• Everything in Starter + Marketing + CRM\n\n🟠 **Scale Package** - ₹2,00,000+\n• Enterprise AI + Blockchain + Cloud\n\n📞 **Custom Solutions Available**\n\nWant a personalized quote?",
      quickReplies: ["Get Quote", "Payment Plans", "Free Consultation"]
    },
    "schedule call": {
      text: "📞 **Book Your Free Consultation:**\n\n🗓️ **Available Slots:**\n• Monday-Friday: 10 AM - 6 PM\n• Weekends: 10 AM - 2 PM\n\n💬 **What We'll Discuss:**\n• Your business goals\n• Current challenges\n• Customized solution roadmap\n• Pricing & timelines\n\nShall I collect your details for scheduling?",
      quickReplies: ["Book Now", "WhatsApp Call", "Email Me"]
    }
  };

  const handleSendMessage = async (text: string) => {
    if (!text.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text: text,
      isBot: false,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue("");
    setIsTyping(true);

    // Simulate AI thinking delay
    setTimeout(() => {
      const botResponse = generateBotResponse(text);
      setMessages(prev => [...prev, botResponse]);
      setIsTyping(false);
    }, 1000 + Math.random() * 1000);
  };

  const generateBotResponse = (userInput: string): Message => {
    const input = userInput.toLowerCase();
    
    // Check for specific keywords and respond accordingly
    for (const [key, response] of Object.entries(predefinedResponses)) {
      if (input.includes(key) || input.includes(key.replace(" ", ""))) {
        return {
          id: Date.now().toString(),
          text: response.text,
          isBot: true,
          timestamp: new Date(),
          quickReplies: response.quickReplies
        };
      }
    }

    // Handle specific queries
    if (input.includes("price") || input.includes("cost") || input.includes("₹")) {
      return {
        id: Date.now().toString(),
        text: "💰 Our services start from ₹15,000 for basic digitization packages.\n\nFor accurate pricing based on your needs:\n• Free audit reveals exact requirements\n• Custom quotes within 24 hours\n• Flexible payment options available\n\nShall I start your free audit?",
        isBot: true,
        timestamp: new Date(),
        quickReplies: ["Start Audit", "Custom Quote", "Payment Options"]
      };
    }

    if (input.includes("contact") || input.includes("phone") || input.includes("call")) {
      return {
        id: Date.now().toString(),
        text: "📞 **Contact BrandBee:**\n\n📱 WhatsApp: +91 98765 43210\n📧 Email: hello@brandbee.ai\n🌐 Website: brandbee.ai\n\n**Best Ways to Reach Us:**\n✅ WhatsApp (Instant response)\n✅ Schedule a call\n✅ Free consultation\n\nHow would you prefer to connect?",
        isBot: true,
        timestamp: new Date(),
        quickReplies: ["WhatsApp", "Schedule Call", "Email"]
      };
    }

    if (input.includes("ai") || input.includes("artificial intelligence")) {
      return {
        id: Date.now().toString(),
        text: "🤖 **AI-Powered Business Solutions:**\n\n• **Smart Chatbots** - 24/7 customer support\n• **Predictive Analytics** - Forecast sales & growth\n• **Content Generation** - AI-created marketing content\n• **Voice AI** - Automated customer calls\n• **Multilingual Support** - English + Hindi + Regional\n\n🚀 Transform your business with AI!\n\nInterested in AI solutions?",
        isBot: true,
        timestamp: new Date(),
        quickReplies: ["AI Demo", "AI Pricing", "Learn More"]
      };
    }

    if (input.includes("help") || input.includes("support")) {
      return {
        id: Date.now().toString(),
        text: "🤝 **How can I help you today?**\n\n🎯 **Popular Topics:**\n• Free AI audit report\n• Service packages & pricing\n• Booking consultations\n• Technical support\n• Payment & billing\n\n💬 **Quick Actions:**\nJust type what you need or use the buttons below!",
        isBot: true,
        timestamp: new Date(),
        quickReplies: ["Free Audit", "Pricing", "Book Call", "Support"]
      };
    }

    // Default response with lead capture
    return {
      id: Date.now().toString(),
      text: "Thanks for your message! 😊\n\nI'd love to help you grow your business. Let me connect you with our team for personalized assistance.\n\n🎯 **Quick Options:**\n• Start with a free audit\n• Speak with an expert\n• Get pricing info\n\nWhat works best for you?",
      isBot: true,
      timestamp: new Date(),
      quickReplies: ["Free Audit", "Speak to Expert", "Get Pricing"],
      leadForm: true
    };
  };

  const handleQuickReply = (reply: string) => {
    handleSendMessage(reply);
  };

  const handleLeadSubmit = () => {
    if (leadData.name && leadData.email) {
      const leadMessage: Message = {
        id: Date.now().toString(),
        text: `Perfect! Thanks ${leadData.name} 👋\n\nI've saved your details:\n📧 ${leadData.email}\n📱 ${leadData.phone}\n🏢 ${leadData.business}\n\n🚀 **Next Steps:**\n✅ Our team will contact you within 2 hours\n✅ Free audit report ready in 24 hours\n✅ Personalized growth strategy included\n\nAnything else I can help with?`,
        isBot: true,
        timestamp: new Date(),
        quickReplies: ["WhatsApp Updates", "Email Report", "Book Call"]
      };
      
      setMessages(prev => [...prev, leadMessage]);
      setShowLeadForm(false);
      setLeadData({ name: "", email: "", phone: "", business: "", service: "" });
    }
  };

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  if (!isOpen) {
    return (
      <div className="fixed bottom-6 right-6 z-50">
        <Button
          onClick={() => setIsOpen(true)}
          className="w-16 h-16 rounded-full bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg hover:shadow-xl transition-all duration-300 group"
        >
          <MessageCircle className="w-8 h-8 group-hover:scale-110 transition-transform" />
        </Button>
        <div className="absolute -top-12 right-0 bg-card border rounded-lg p-2 shadow-lg animate-bounce">
          <p className="text-sm font-medium">Need help? Chat with BrandBee AI! 🐝</p>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <Card className={`w-96 h-[600px] shadow-2xl border-2 border-primary/20 transition-all duration-300 ${isMinimized ? 'h-16' : ''}`}>
        {/* Header */}
        <CardHeader className="p-4 bg-primary text-primary-foreground rounded-t-lg">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-primary-foreground rounded-full flex items-center justify-center">
                <Bot className="w-6 h-6 text-primary" />
              </div>
              <div>
                <CardTitle className="text-lg">BrandBee AI</CardTitle>
                <p className="text-sm opacity-90">Online • Powered by AI</p>
              </div>
            </div>
            <div className="flex items-center gap-1">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setIsMinimized(!isMinimized)}
                className="text-primary-foreground hover:bg-primary-foreground/20 p-1"
              >
                {isMinimized ? <Maximize2 className="w-4 h-4" /> : <Minimize2 className="w-4 h-4" />}
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setIsOpen(false)}
                className="text-primary-foreground hover:bg-primary-foreground/20 p-1"
              >
                <X className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </CardHeader>

        {!isMinimized && (
          <CardContent className="p-0 flex flex-col h-[536px]">
            {/* Messages */}
            <div 
              ref={chatContainerRef}
              className="flex-1 overflow-y-auto p-4 space-y-4 bg-muted/30"
            >
              {messages.map((message) => (
                <div key={message.id} className={`flex ${message.isBot ? 'justify-start' : 'justify-end'}`}>
                  <div className={`flex items-start gap-2 max-w-[85%] ${message.isBot ? '' : 'flex-row-reverse'}`}>
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                      message.isBot ? 'bg-primary text-primary-foreground' : 'bg-accent text-accent-foreground'
                    }`}>
                      {message.isBot ? <Bot className="w-4 h-4" /> : <User className="w-4 h-4" />}
                    </div>
                    <div className="space-y-1">
                      <div className={`rounded-lg p-3 ${
                        message.isBot 
                          ? 'bg-card border border-border text-card-foreground' 
                          : 'bg-primary text-primary-foreground'
                      }`}>
                        <p className="text-sm whitespace-pre-line">{message.text}</p>
                      </div>
                      <p className={`text-xs text-muted-foreground ${message.isBot ? 'text-left' : 'text-right'}`}>
                        {formatTime(message.timestamp)}
                      </p>
                      
                      {/* Quick Replies */}
                      {message.quickReplies && (
                        <div className="flex flex-wrap gap-2 mt-2">
                          {message.quickReplies.map((reply, index) => (
                            <Button
                              key={index}
                              variant="outline"
                              size="sm"
                              onClick={() => handleQuickReply(reply)}
                              className="text-xs h-8"
                            >
                              {reply}
                            </Button>
                          ))}
                        </div>
                      )}

                      {/* Lead Form */}
                      {message.leadForm && showLeadForm && (
                        <Card className="mt-3 p-3 border-primary/20">
                          <div className="space-y-3">
                            <p className="text-sm font-medium">Let's get you connected!</p>
                            <div className="grid grid-cols-1 gap-2">
                              <Input
                                placeholder="Your Name*"
                                value={leadData.name}
                                onChange={(e) => setLeadData({...leadData, name: e.target.value})}
                                className="h-8"
                              />
                              <Input
                                placeholder="Email*"
                                type="email"
                                value={leadData.email}
                                onChange={(e) => setLeadData({...leadData, email: e.target.value})}
                                className="h-8"
                              />
                              <Input
                                placeholder="Phone"
                                value={leadData.phone}
                                onChange={(e) => setLeadData({...leadData, phone: e.target.value})}
                                className="h-8"
                              />
                              <Input
                                placeholder="Business Name"
                                value={leadData.business}
                                onChange={(e) => setLeadData({...leadData, business: e.target.value})}
                                className="h-8"
                              />
                            </div>
                            <Button 
                              onClick={handleLeadSubmit}
                              size="sm" 
                              className="w-full"
                              disabled={!leadData.name || !leadData.email}
                            >
                              Connect with BrandBee
                            </Button>
                          </div>
                        </Card>
                      )}

                      {message.leadForm && !showLeadForm && (
                        <Button
                          onClick={() => setShowLeadForm(true)}
                          variant="outline"
                          size="sm"
                          className="mt-2"
                        >
                          <User className="w-4 h-4 mr-2" />
                          Share Contact Details
                        </Button>
                      )}
                    </div>
                  </div>
                </div>
              ))}
              
              {/* Typing Indicator */}
              {isTyping && (
                <div className="flex justify-start">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                      <Bot className="w-4 h-4 text-primary-foreground" />
                    </div>
                    <div className="bg-card border rounded-lg p-3">
                      <div className="flex space-x-1">
                        <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce"></div>
                        <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                        <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
              
              <div ref={messagesEndRef} />
            </div>

            <Separator />

            {/* Input */}
            <div className="p-4 bg-card">
              <div className="flex gap-2">
                <Input
                  placeholder="Ask me anything about BrandBee services..."
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSendMessage(inputValue)}
                  className="flex-1"
                />
                <Button 
                  onClick={() => handleSendMessage(inputValue)}
                  disabled={!inputValue.trim()}
                  className="px-3"
                >
                  <Send className="w-4 h-4" />
                </Button>
              </div>
              <div className="flex items-center justify-center mt-2">
                <Badge variant="secondary" className="text-xs">
                  <Zap className="w-3 h-3 mr-1" />
                  Powered by BrandBee AI
                </Badge>
              </div>
            </div>
          </CardContent>
        )}
      </Card>
    </div>
  );
}