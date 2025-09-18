import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X, Phone } from "lucide-react";
import { Link, useLocation } from "react-router-dom";

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navigation = [
    { name: "Home", href: "/" },
    { name: "Velório Diário", href: "/velorio-diario" },
    { name: "Velório Online", href: "/velorio-online" },
    { name: "Jazigos", href: "/jazigos" },
    { name: "Crematório", href: "/crematorio" },
    { name: "Planos", href: "/planos" },
    { name: "Serviços", href: "/" },
    { name: "Fale Conosco", href: "/fale-conosco" },
  ];

  return (
    <header 
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        isScrolled 
          ? "bg-background/95 backdrop-blur-md shadow-elegant" 
          : "bg-transparent"
      }`}
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-3">
            <div className="w-12 h-12 rounded-full bg-gold-gradient flex items-center justify-center">
              <span className="text-white font-playfair font-bold text-xl">MJ</span>
            </div>
            <div>
              <h1 className="font-playfair font-bold text-xl text-elegant-earth">Memorial Jardim</h1>
              <p className="text-xs text-muted-foreground">Santo André</p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {navigation.map((item) => (
              <Link
                key={item.name}
                to={item.href}
                className={`transition-colors duration-300 font-medium ${
                  location.pathname === item.href || (item.href === "/" && location.pathname === "/")
                    ? "text-elegant-gold font-semibold" 
                    : "text-foreground hover:text-elegant-gold"
                }`}
                onClick={(e) => {
                  if (item.name === "Serviços" && location.pathname === "/") {
                    e.preventDefault();
                    document.getElementById("services")?.scrollIntoView({ behavior: "smooth" });
                  }
                }}
              >
                {item.name}
              </Link>
            ))}
          </nav>

          {/* Contact Info & CTA */}
          <div className="hidden lg:flex items-center space-x-6">
            <div className="flex items-center space-x-4 text-sm">
              <div className="flex items-center space-x-1 text-muted-foreground">
                <Phone className="w-4 h-4" />
                <span>(11) 4433-3437</span>
              </div>
              <div className="flex items-center space-x-1 text-muted-foreground">
                <Phone className="w-4 h-4" />
                <span>(11) 94751-0007</span>
              </div>
            </div>
            <Link to="/fale-conosco">
              <Button variant="hero" size="sm">
                Fale Conosco
              </Button>
            </Link>
          </div>

          {/* Mobile menu button */}
          <button
            className="md:hidden p-2"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-background/95 backdrop-blur-md border-t border-border">
            <nav className="px-4 py-6 space-y-4">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  to={item.href}
                  className={`block transition-colors duration-300 font-medium ${
                    location.pathname === item.href || (item.href === "/" && location.pathname === "/")
                      ? "text-elegant-gold font-semibold" 
                      : "text-foreground hover:text-elegant-gold"
                  }`}
                  onClick={(e) => {
                    setIsMobileMenuOpen(false);
                    if (item.name === "Serviços" && location.pathname === "/") {
                      e.preventDefault();
                      setTimeout(() => {
                        document.getElementById("services")?.scrollIntoView({ behavior: "smooth" });
                      }, 100);
                    }
                  }}
                >
                  {item.name}
                </Link>
              ))}
              <div className="pt-4 border-t border-border">
                <Link to="/fale-conosco">
                  <Button variant="hero" size="sm" className="w-full">
                    Fale Conosco
                  </Button>
                </Link>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;