import React, { useState } from "react";
import {
  Phone,
  Mail,
  MapPin,
  Menu,
  X,
  Star,
  Clock,
  ArrowRight,
} from "lucide-react";

const PremiumBusinessDemo = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("accueil");

  // Données simulées pour la démo
  const businessInfo = {
    name: "ExcelPro Services",
    tagline: "Votre excellence, notre priorité",
    phone: "+33 1 23 45 67 89",
    email: "contact@excelpro.com",
    address: "123 Avenue des Champs, 75008 Paris",
    description:
      "Nous fournissons des services professionnels de haute qualité depuis plus de 10 ans. Notre expertise et notre dévouement font de nous le partenaire idéal pour vos projets.",
  };

  const services = [
    {
      icon: "🚀",
      title: "Consultation Stratégique",
      description:
        "Analyse approfondie de vos besoins et élaboration de stratégies sur mesure.",
    },
    {
      icon: "💼",
      title: "Gestion de Projet",
      description:
        "Suivi et coordination de vos projets avec une méthodologie éprouvée.",
    },
    {
      icon: "📈",
      title: "Optimisation Performance",
      description:
        "Amélioration continue de vos processus pour maximiser vos résultats.",
    },
  ];

  const testimonials = [
    {
      name: "Marie Lambert",
      company: "Director Tech",
      content:
        "Service exceptionnel ! Professionalisme et qualité au rendez-vous.",
      rating: 5,
    },
    {
      name: "Pierre Dubois",
      company: "CEO Innovation",
      content:
        "Collaboration fructueuse avec des résultats dépassant nos attentes.",
      rating: 5,
    },
  ];

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        size={16}
        className={
          i < rating ? "text-yellow-400 fill-current" : "text-gray-300"
        }
      />
    ));
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            {/* Logo */}
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-purple-600 rounded-xl flex items-center justify-center">
                <span className="text-white font-bold text-xl">E</span>
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">
                  {businessInfo.name}
                </h1>
                <p className="text-sm text-gray-600 hidden sm:block">
                  {businessInfo.tagline}
                </p>
              </div>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-8">
              <button
                onClick={() => setActiveTab("accueil")}
                className={`font-medium transition-colors ${
                  activeTab === "accueil"
                    ? "text-blue-600"
                    : "text-gray-700 hover:text-blue-600"
                }`}
              >
                Accueil
              </button>
              <button
                onClick={() => setActiveTab("services")}
                className={`font-medium transition-colors ${
                  activeTab === "services"
                    ? "text-blue-600"
                    : "text-gray-700 hover:text-blue-600"
                }`}
              >
                Services
              </button>
              <button
                onClick={() => setActiveTab("contact")}
                className={`font-medium transition-colors ${
                  activeTab === "contact"
                    ? "text-blue-600"
                    : "text-gray-700 hover:text-blue-600"
                }`}
              >
                Contact
              </button>
              <button className="bg-blue-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-blue-700 transition-colors">
                Nous Contacter
              </button>
            </nav>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {/* Mobile Menu */}
          {isMenuOpen && (
            <div className="md:hidden py-4 border-t">
              <div className="flex flex-col space-y-4">
                <button
                  onClick={() => {
                    setActiveTab("accueil");
                    setIsMenuOpen(false);
                  }}
                  className="text-left font-medium py-2"
                >
                  Accueil
                </button>
                <button
                  onClick={() => {
                    setActiveTab("services");
                    setIsMenuOpen(false);
                  }}
                  className="text-left font-medium py-2"
                >
                  Services
                </button>
                <button
                  onClick={() => {
                    setActiveTab("contact");
                    setIsMenuOpen(false);
                  }}
                  className="text-left font-medium py-2"
                >
                  Contact
                </button>
              </div>
            </div>
          )}
        </div>
      </header>

      {/* Main Content */}
      <main>
        {/* Page d'Accueil */}
        {activeTab === "accueil" && (
          <div className="animate-fade-in">
            {/* Hero Section */}
            <section className="bg-gradient-to-br from-blue-50 to-purple-50 py-20">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                  <div>
                    <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
                      Excellence &{" "}
                      <span className="text-blue-600">Innovation</span>
                    </h1>
                    <p className="text-xl text-gray-600 mb-8">
                      {businessInfo.description}
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4">
                      <button className="bg-blue-600 text-white px-8 py-4 rounded-lg font-semibold hover:bg-blue-700 transition-colors flex items-center justify-center">
                        Découvrir nos Services
                        <ArrowRight size={20} className="ml-2" />
                      </button>
                      <button className="border-2 border-gray-300 text-gray-700 px-8 py-4 rounded-lg font-semibold hover:border-blue-600 hover:text-blue-600 transition-colors">
                        Nous Contacter
                      </button>
                    </div>
                  </div>
                  <div className="bg-white rounded-2xl shadow-xl p-8">
                    <div className="text-center">
                      <div className="w-32 h-32 bg-gradient-to-br from-blue-600 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-6">
                        <span className="text-white text-4xl font-bold">E</span>
                      </div>
                      <h3 className="text-2xl font-bold text-gray-900 mb-4">
                        10+ Années d'Expérience
                      </h3>
                      <p className="text-gray-600 mb-6">
                        Confiez-nous vos projets et bénéficiez de notre
                        expertise
                      </p>
                      <div className="flex justify-center space-x-4">
                        <div className="text-center">
                          <div className="text-2xl font-bold text-blue-600">
                            500+
                          </div>
                          <div className="text-gray-600">Clients</div>
                        </div>
                        <div className="text-center">
                          <div className="text-2xl font-bold text-blue-600">
                            95%
                          </div>
                          <div className="text-gray-600">Satisfaction</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Services Preview */}
            <section className="py-20 bg-white">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                  <h2 className="text-4xl font-bold text-gray-900 mb-4">
                    Nos Services Premium
                  </h2>
                  <p className="text-xl text-gray-600">
                    Des solutions adaptées à vos besoins spécifiques
                  </p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  {services.slice(0, 3).map((service, index) => (
                    <div
                      key={index}
                      className="bg-gray-50 rounded-2xl p-8 text-center hover:shadow-lg transition-shadow"
                    >
                      <div className="text-4xl mb-4">{service.icon}</div>
                      <h3 className="text-xl font-bold text-gray-900 mb-4">
                        {service.title}
                      </h3>
                      <p className="text-gray-600">{service.description}</p>
                    </div>
                  ))}
                </div>
                <div className="text-center mt-12">
                  <button
                    onClick={() => setActiveTab("services")}
                    className="text-blue-600 font-semibold hover:text-blue-700 transition-colors"
                  >
                    Voir tous nos services →
                  </button>
                </div>
              </div>
            </section>
          </div>
        )}

        {/* Page Services */}
        {activeTab === "services" && (
          <div className="animate-fade-in py-20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center mb-16">
                <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                  Nos Services
                </h1>
                <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                  Découvrez l'étendue de notre expertise et de nos solutions sur
                  mesure
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
                {services.map((service, index) => (
                  <div
                    key={index}
                    className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-xl transition-shadow"
                  >
                    <div className="text-4xl mb-4">{service.icon}</div>
                    <h3 className="text-xl font-bold text-gray-900 mb-4">
                      {service.title}
                    </h3>
                    <p className="text-gray-600 mb-6">{service.description}</p>
                    <button className="text-blue-600 font-semibold hover:text-blue-700 transition-colors">
                      En savoir plus →
                    </button>
                  </div>
                ))}
              </div>

              {/* Témoignages */}
              <div className="bg-gray-50 rounded-2xl p-8">
                <h2 className="text-3xl font-bold text-gray-900 text-center mb-8">
                  Ils Nous Font Confiance
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {testimonials.map((testimonial, index) => (
                    <div
                      key={index}
                      className="bg-white rounded-xl p-6 shadow-sm"
                    >
                      <div className="flex mb-4">
                        {renderStars(testimonial.rating)}
                      </div>
                      <p className="text-gray-700 italic mb-4">
                        "{testimonial.content}"
                      </p>
                      <div>
                        <div className="font-semibold text-gray-900">
                          {testimonial.name}
                        </div>
                        <div className="text-gray-600 text-sm">
                          {testimonial.company}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Page Contact */}
        {activeTab === "contact" && (
          <div className="animate-fade-in py-20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                {/* Informations de contact */}
                <div>
                  <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                    Contactez-Nous
                  </h1>
                  <p className="text-xl text-gray-600 mb-8">
                    Prêt à démarrer votre projet ? Discutons de vos besoins et
                    objectifs.
                  </p>

                  <div className="space-y-6">
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                        <Phone size={24} className="text-blue-600" />
                      </div>
                      <div>
                        <div className="font-semibold text-gray-900">
                          Téléphone
                        </div>
                        <div className="text-gray-600">
                          {businessInfo.phone}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                        <Mail size={24} className="text-blue-600" />
                      </div>
                      <div>
                        <div className="font-semibold text-gray-900">Email</div>
                        <div className="text-gray-600">
                          {businessInfo.email}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                        <MapPin size={24} className="text-blue-600" />
                      </div>
                      <div>
                        <div className="font-semibold text-gray-900">
                          Adresse
                        </div>
                        <div className="text-gray-600">
                          {businessInfo.address}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                        <Clock size={24} className="text-blue-600" />
                      </div>
                      <div>
                        <div className="font-semibold text-gray-900">
                          Horaires
                        </div>
                        <div className="text-gray-600">Lun - Ven: 8h - 18h</div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Formulaire de contact */}
                <div className="bg-gray-50 rounded-2xl p-8">
                  <h3 className="text-2xl font-bold text-gray-900 mb-6">
                    Envoyez-nous un message
                  </h3>
                  <form className="space-y-6">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Nom complet *
                        </label>
                        <input
                          type="text"
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                          placeholder="Votre nom"
                          required
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Email *
                        </label>
                        <input
                          type="email"
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                          placeholder="votre@email.com"
                          required
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Sujet *
                      </label>
                      <input
                        type="text"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        placeholder="Sujet de votre message"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Message *
                      </label>
                      <textarea
                        rows="6"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        placeholder="Décrivez votre projet ou demande..."
                        required
                      ></textarea>
                    </div>
                    <button
                      type="submit"
                      className="w-full bg-blue-600 text-white py-4 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
                    >
                      Envoyer le Message
                    </button>
                  </form>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="flex justify-center items-center space-x-3 mb-6">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold">E</span>
              </div>
              <div className="text-xl font-bold">{businessInfo.name}</div>
            </div>
            <p className="text-gray-400 mb-6">{businessInfo.tagline}</p>
            <div className="text-gray-400 text-sm">
              &copy; 2024 {businessInfo.name}. Tous droits réservés.
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default PremiumBusinessDemo;
