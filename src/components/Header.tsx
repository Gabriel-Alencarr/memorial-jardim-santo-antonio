import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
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
    { name: "Memorial", href: "/memorial" },
    { name: "Jazigos", href: "/jazigos" },
    { name: "Crematório", href: "/crematorio" },
    { name: "Velório Diário", href: "/velorio-diario" },
    { name: "Velório Online", href: "/velorio-online" },
    { name: "Floricultura", href: "/floricultura" },
    { name: "Cartas", href: "/cartas" },
  ];

  return (
    <header 
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        isScrolled 
          ? "bg-white/95 backdrop-blur-md shadow-elegant border-b border-border" 
          : "bg-white/90 backdrop-blur-sm"
      }`}
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-3">
            <img 
              src="/logo-memorial-jardim.png" 
              alt="Memorial Jardim Santo André" 
              className="h-12 w-auto"
            />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {navigation.map((item) => (
              <Link
                key={item.name}
                to={item.href}
                className={`relative transition-all duration-300 font-medium group ${
                  location.pathname === item.href || (item.href === "/" && location.pathname === "/")
                    ? "text-amber-600 font-semibold" 
                    : "text-gray-700 hover:text-amber-600"
                }`}
              >
                <span className="relative z-10">{item.name}</span>
                {/* Efeito de underline animado */}
                <span className={`absolute bottom-0 left-0 h-0.5 bg-amber-600 transition-all duration-300 ${
                  location.pathname === item.href || (item.href === "/" && location.pathname === "/")
                    ? "w-full" 
                    : "w-0 group-hover:w-full"
                }`} />
                {/* Efeito de brilho no hover */}
                <span className="absolute inset-0 bg-gradient-to-r from-transparent via-amber-100/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-sm" />
              </Link>
            ))}
          </nav>

          {/* CTA Button */}
          <div className="hidden lg:flex items-center">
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
          <div className="md:hidden bg-white/95 backdrop-blur-md border-t border-border">
            <nav className="px-4 py-6 space-y-4">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  to={item.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`block w-full text-left transition-all duration-300 font-medium group ${
                    location.pathname === item.href || (item.href === "/" && location.pathname === "/")
                      ? "text-amber-600 font-semibold" 
                      : "text-gray-700 hover:text-amber-600"
                  }`}
                >
                  <span className="relative z-10">{item.name}</span>
                  {/* Efeito de slide no mobile */}
                  <span className="absolute left-0 top-0 h-full w-0 bg-amber-100/30 transition-all duration-300 group-hover:w-full rounded-sm" />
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