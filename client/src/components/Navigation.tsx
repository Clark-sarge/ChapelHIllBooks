import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import logoImage from "@assets/Chapel Hill Bookkeeping retro logo_1762391164204.jpg";

export default function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [location] = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setIsMobileMenuOpen(false);
    }
  };

  const navLinks = [
    { label: "Home", sectionId: "home" },
    { label: "Services", sectionId: "services" },
    { label: "About", sectionId: "about" },
    { label: "Contact", sectionId: "contact" },
  ];

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        isScrolled ? "bg-background/95 backdrop-blur-sm shadow-sm" : "bg-background/80 backdrop-blur-sm"
      }`}
    >
      <nav className="max-w-7xl mx-auto px-4 md:px-8 h-16 flex items-center justify-between">
        <button
          onClick={() => scrollToSection("home")}
          className="flex items-center gap-3 hover-elevate active-elevate-2 px-2 py-1 rounded-md -ml-2"
          data-testid="link-home"
        >
          <img 
            src={logoImage} 
            alt="Chapel Hill Bookkeeping" 
            className="h-12 w-auto"
          />
          <span className="text-xl md:text-2xl font-bold text-foreground">
            Chapel Hill Bookkeeping
          </span>
        </button>

        <div className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => (
            <Button
              key={link.sectionId}
              variant="ghost"
              onClick={() => scrollToSection(link.sectionId)}
              data-testid={`link-${link.sectionId}`}
            >
              {link.label}
            </Button>
          ))}
          <Button
            onClick={() => scrollToSection("contact")}
            className="ml-2"
            data-testid="button-cta-nav"
          >
            Get Free Consultation
          </Button>
        </div>

        <Button
          variant="ghost"
          size="icon"
          className="md:hidden"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          data-testid="button-menu-toggle"
        >
          {isMobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </Button>
      </nav>

      {isMobileMenuOpen && (
        <div className="md:hidden bg-card border-t border-border">
          <div className="px-4 py-4 space-y-2">
            {navLinks.map((link) => (
              <Button
                key={link.sectionId}
                variant="ghost"
                className="w-full justify-start"
                onClick={() => scrollToSection(link.sectionId)}
                data-testid={`link-mobile-${link.sectionId}`}
              >
                {link.label}
              </Button>
            ))}
            <Button
              className="w-full"
              onClick={() => scrollToSection("contact")}
              data-testid="button-cta-mobile"
            >
              Get Free Consultation
            </Button>
          </div>
        </div>
      )}
    </header>
  );
}
