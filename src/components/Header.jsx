import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, Phone, Mail } from "lucide-react";
import logo from "../assets/logowhite1.png";

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Fonction générique pour ouvrir WhatsApp
  const openWhatsApp = (customMessage = null) => {
    const phoneNumber = "2250700713501";
    
    let message = customMessage || "Bonjour, je suis intéressé par vos templates. Pouvez-vous me renseigner ?";
    
    // Personnalisation basée sur la page actuelle
    if (location.pathname === "/templates") {
      message = "Bonjour, je souhaite voir vos différents templates disponibles. Pouvez-vous me guider ?";
    } else if (location.pathname.includes('/templates/')) {
      // Essayer de récupérer le nom du template depuis la page
      const templateElement = document.querySelector('h1, .template-title');
      const templateName = templateElement ? templateElement.textContent : "ce template";
      message = `Bonjour, je suis intéressé par le template "${templateName}". Pouvez-vous me donner plus d'informations ?`;
    } else if (location.pathname === "/") {
      message = "Bonjour, je souhaite en savoir plus sur vos services de templates. Pouvez-vous me contacter ?";
    }
    
    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;
    
    window.open(whatsappUrl, '_blank');
  };

  return (
    <header
      className={`fixed w-full top-0 z-50 transition-all duration-300 ${
        isScrolled ? "bg-white shadow-lg" : "bg-transparent"
      }`}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <div className="w-48 h-48 rounded-2xl overflow-hidden flex items-center justify-center">
              <img
                src={logo}
                alt="Logo"
                className="w-full h-full object-contain"
              />
            </div>

            <p className="text-xs text-gray-500 hidden sm:block leading-tight">
              Solutions Digitales pour Commerçants
            </p>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <Link
              to="/"
              className={`font-medium transition-colors ${
                location.pathname === "/"
                  ? "text-blue-600"
                  : "text-gray-700 hover:text-blue-600"
              }`}
            >
              Accueil
            </Link>
            <Link
              to="/templates"
              className={`font-medium transition-colors ${
                location.pathname === "/templates"
                  ? "text-blue-600"
                  : "text-gray-700 hover:text-blue-600"
              }`}
            >
              Templates
            </Link>
            <a
              href="tel:+2250700713501"
              className="flex items-center space-x-2 text-gray-700 hover:text-blue-600"
            >
              <Phone size={16} />
              <span>+225 07 00 71 35 01</span>
            </a>
            <button
              onClick={() => openWhatsApp()}
              className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-2 rounded-lg font-semibold hover:shadow-lg transition-all hover:scale-105"
            >
              Commander
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden text-gray-700"
          >
            {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden absolute top-full left-0 right-0 bg-white shadow-lg border-t">
            <div className="px-4 py-6 space-y-4">
              <Link 
                to="/" 
                className="block py-2 text-lg font-medium"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Accueil
              </Link>
              <Link 
                to="/templates" 
                className="block py-2 text-lg font-medium"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Templates
              </Link>
              <a
                href="tel:+2250700713501"
                className="flex items-center space-x-2 py-2"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                <Phone size={16} />
                <span>+225 07 00 71 35 01</span>
              </a>
              <button 
                onClick={() => {
                  openWhatsApp();
                  setIsMobileMenuOpen(false);
                }}
                className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 rounded-lg font-semibold hover:shadow-lg"
              >
                Commander
              </button>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Header;