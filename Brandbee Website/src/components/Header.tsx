import { Button } from "./ui/button";
import { Menu, X, BarChart3 } from "lucide-react";
import { useState } from "react";

interface HeaderProps {
  onDashboardClick?: () => void;
}

export function Header({ onDashboardClick }: HeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navItems = [
    { label: "Home", href: "#home" },
    { label: "Services", href: "#services" },
    { label: "About", href: "#about" },
    { label: "Free Audit", href: "#audit" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <header className="fixed top-0 w-full bg-background/95 backdrop-blur-sm border-b border-border z-50">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <span className="text-primary-foreground font-bold">B</span>
            </div>
            <span className="text-xl font-bold text-foreground">BrandBee</span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="text-foreground/80 hover:text-foreground transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* CTA Buttons */}
          <div className="hidden md:flex items-center gap-2">
            {onDashboardClick && (
              <Button variant="outline" onClick={onDashboardClick}>
                <BarChart3 className="mr-2 h-4 w-4" />
                Dashboard
              </Button>
            )}
            <Button>Get Free Audit</Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-border">
            <nav className="flex flex-col space-y-4">
              {navItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="text-foreground/80 hover:text-foreground transition-colors"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.label}
                </a>
              ))}
              <div className="flex flex-col gap-2 mt-4">
                {onDashboardClick && (
                  <Button variant="outline" className="w-fit" onClick={() => { onDashboardClick(); setIsMenuOpen(false); }}>
                    <BarChart3 className="mr-2 h-4 w-4" />
                    Dashboard
                  </Button>
                )}
                <Button className="w-fit">Get Free Audit</Button>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}