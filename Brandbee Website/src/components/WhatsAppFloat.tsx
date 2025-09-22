import { MessageCircle } from "lucide-react";
import { Button } from "./ui/button";

export function WhatsAppFloat() {
  const handleWhatsAppClick = () => {
    const message = encodeURIComponent("Hi! I'm interested in BrandBee's services. Can you help me get started?");
    window.open(`https://wa.me/919876543210?text=${message}`, '_blank');
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <Button
        onClick={handleWhatsAppClick}
        className="w-14 h-14 rounded-full bg-green-500 hover:bg-green-600 text-white shadow-lg hover:shadow-xl transition-all duration-300 animate-pulse"
        size="icon"
      >
        <MessageCircle className="w-6 h-6" />
      </Button>
      <div className="absolute -top-12 -left-20 bg-background border border-border rounded-lg px-3 py-2 shadow-lg hidden group-hover:block">
        <p className="text-sm whitespace-nowrap">Chat with us!</p>
        <div className="absolute top-full left-1/2 transform -translate-x-1/2 border-4 border-transparent border-t-border"></div>
      </div>
    </div>
  );
}