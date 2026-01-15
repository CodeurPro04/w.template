import React, { useState } from "react";
import {
  Phone,
  Mail,
  MapPin,
  Menu,
  X,
  Star,
  ChevronRight,
  Play,
  Calendar,
  Award,
  Gem,
  Brush,
  Eye,
  Users,
  Clock,
  CheckCircle,
  Instagram,
  Facebook,
  Twitter,
  ArrowRight,
  Quote,
} from "lucide-react";

const EleganceProDemo = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("accueil");

  const companyInfo = {
    name: "Luxe & Élégance",
    tagline: "L'excellence réinventée",
    phone: "+33 1 45 67 89 00",
    email: "contact@luxe-elegance.com",
    address: "88 Avenue Montaigne, 75008 Paris",
  };

  const collections = [
    {
      id: 1,
      name: "Collection Printemps-Été 2024",
      description: "Une symphonie de couleurs et de textures inspirée des jardins français",
      image: "🌸",
      items: 24,
      category: "Mode"
    },
    {
      id: 2,
      name: "Haute Joaillerie",
      description: "Pièces uniques serties de diamants et pierres précieuses",
      image: "💎",
      items: 12,
      category: "Joaillerie"
    },
    {
      id: 3,
      name: "Art de la Table",
      description: "Services en porcelaine fine et cristal taillé main",
      image: "🍽️",
      items: 18,
      category: "Art de Vivre"
    },
    {
      id: 4,
      name: "Collection Privée",
      description: "Créations sur mesure pour une élégance absolue",
      image: "👑",
      items: 8,
      category: "Exclusivité"
    }
  ];

  const savoirFaire = [
    {
      step: "01",
      title: "Conception Créative",
      description: "Notre équipe de designers élabore des concepts uniques inspirés par l'art et la nature",
      duration: "2-3 semaines",
      icon: <Brush size={24} />
    },
    {
      step: "02",
      title: "Sélection des Matériaux",
      description: "Choix méticuleux des matières premières les plus rares et précieuses",
      duration: "1-2 semaines",
      icon: <Gem size={24} />
    },
    {
      step: "03",
      title: "Fabrication Artisanale",
      description: "Réalisation par nos artisans experts selon des techniques ancestrales",
      duration: "4-6 semaines",
      icon: <Award size={24} />
    },
    {
      step: "04",
      title: "Contrôle Qualité",
      description: "Inspection rigoureuse pour garantir la perfection de chaque détail",
      duration: "1 semaine",
      icon: <Eye size={24} />
    }
  ];

  const testimonials = [
    {
      name: "Sophie de La Vallière",
      role: "Client Privé",
      content: "Une expérience véritablement exceptionnelle. L'attention portée aux détails et le service personnalisé ont dépassé toutes mes attentes.",
      rating: 5
    },
    {
      name: "Comte Alexandre D.",
      role: "Collectionneur",
      content: "Le savoir-faire artisanal et la créativité de Luxe & Élégance sont incomparables. Chaque pièce raconte une histoire.",
      rating: 5
    },
    {
      name: "Madame Élise Moreau",
      role: "Styliste",
      content: "Le raffinement et l'élégance qui se dégagent de leurs créations sont tout simplement inspirants.",
      rating: 5
    }
  ];

  const features = [
    {
      icon: "🎯",
      title: "Précision",
      description: "Une attention méticuleuse aux détails",
    },
    {
      icon: "💎",
      title: "Qualité",
      description: "Des matériaux et finitions d'exception",
    },
    {
      icon: "✨",
      title: "Exclusivité",
      description: "Des créations uniques et personnalisées",
    },
  ];

  const scrollToSection = (sectionId) => {
    setActiveSection(sectionId);
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMenuOpen(false);
  };

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star 
        key={i} 
        size={16} 
        className={i < rating ? "text-yellow-400 fill-current" : "text-gray-300"} 
      />
    ));
  };

  const renderSection = () => {
    switch (activeSection) {
      case 'accueil':
        return (
          <>
            {/* Hero Section Luxueuse */}
            <section id="accueil" className="relative min-h-screen flex items-center justify-center overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-purple-900/20 to-pink-900/10"></div>
              <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                <h1 className="text-6xl md:text-8xl font-serif font-light text-gray-900 mb-6 tracking-tight">
                  L'Art de <span className="italic">l'Élégance</span>
                </h1>
                <p className="text-xl md:text-2xl text-gray-600 mb-8 max-w-2xl mx-auto font-light">
                  Découvrez un univers où le raffinement rencontre l'excellence,
                  créant des expériences uniques et mémorables.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                  <button 
                    onClick={() => scrollToSection('collections')}
                    className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-8 py-4 rounded-full font-light hover:shadow-xl transition-all duration-300 flex items-center space-x-2"
                  >
                    <span>Explorer la Collection</span>
                    <ChevronRight size={20} />
                  </button>
                  <button className="border border-gray-300 text-gray-700 px-8 py-4 rounded-full font-light hover:border-purple-600 hover:text-purple-600 transition-all duration-300 flex items-center space-x-2">
                    <Play size={20} />
                    <span>Voir la Vidéo</span>
                  </button>
                </div>
              </div>
            </section>

            {/* Features Élégantes */}
            <section className="py-20 bg-white">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                  <h2 className="text-4xl md:text-5xl font-serif font-light text-gray-900 mb-4">
                    Notre <span className="italic">Signature</span>
                  </h2>
                  <p className="text-xl text-gray-600 font-light max-w-2xl mx-auto">
                    Une approche unique qui définit notre excellence et notre
                    engagement envers la perfection.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  {features.map((feature, index) => (
                    <div
                      key={index}
                      className="group text-center p-8 hover:transform hover:scale-105 transition-all duration-500"
                    >
                      <div className="text-6xl mb-6 transform group-hover:scale-110 transition-transform duration-500">
                        {feature.icon}
                      </div>
                      <h3 className="text-2xl font-serif font-light text-gray-900 mb-4">
                        {feature.title}
                      </h3>
                      <p className="text-gray-600 font-light leading-relaxed">
                        {feature.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          </>
        );

      case 'collections':
        return (
          <section id="collections" className="py-20 min-h-screen">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center mb-16">
                <h1 className="text-4xl md:text-5xl font-serif font-light text-gray-900 mb-4">
                  Nos <span className="italic">Collections</span>
                </h1>
                <p className="text-xl text-gray-600 font-light max-w-2xl mx-auto">
                  Découvrez l'excellence à travers nos créations exclusives
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {collections.map((collection) => (
                  <div key={collection.id} className="group bg-white rounded-3xl shadow-sm hover:shadow-2xl transition-all duration-500 overflow-hidden">
                    <div className="relative h-80 bg-gradient-to-br from-purple-50 to-pink-50 flex items-center justify-center">
                      <div className="text-8xl transform group-hover:scale-110 transition-transform duration-500">
                        {collection.image}
                      </div>
                      <div className="absolute top-4 right-4">
                        <span className="bg-white/80 backdrop-blur-sm px-3 py-1 rounded-full text-sm font-light text-gray-700">
                          {collection.items} pièces
                        </span>
                      </div>
                    </div>
                    
                    <div className="p-8">
                      <div className="text-sm text-purple-600 font-light mb-2">
                        {collection.category}
                      </div>
                      <h3 className="text-2xl font-serif font-light text-gray-900 mb-4">
                        {collection.name}
                      </h3>
                      <p className="text-gray-600 font-light mb-6 leading-relaxed">
                        {collection.description}
                      </p>
                      <button className="text-purple-600 font-light hover:text-purple-700 transition-colors flex items-center space-x-2 group">
                        <span>Découvrir la collection</span>
                        <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {/* Call to Action */}
              <div className="text-center mt-16">
                <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-3xl p-12 max-w-4xl mx-auto">
                  <h3 className="text-3xl font-serif font-light text-gray-900 mb-4">
                    Collection Sur Mesure
                  </h3>
                  <p className="text-gray-600 font-light mb-8 max-w-2xl mx-auto">
                    Créons ensemble une pièce unique qui reflète votre personnalité et votre style
                  </p>
                  <button 
                    onClick={() => scrollToSection('contact')}
                    className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-8 py-4 rounded-full font-light hover:shadow-xl transition-all duration-300"
                  >
                    Demander une Consultation
                  </button>
                </div>
              </div>
            </div>
          </section>
        );

      case 'savoir-faire':
        return (
          <section id="savoir-faire" className="py-20 min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center mb-16">
                <h1 className="text-4xl md:text-5xl font-serif font-light text-gray-900 mb-4">
                  Notre <span className="italic">Savoir-Faire</span>
                </h1>
                <p className="text-xl text-gray-600 font-light max-w-2xl mx-auto">
                  Un processus artisanal où chaque étape est une promesse d'excellence
                </p>
              </div>

              {/* Processus */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20">
                <div>
                  <h2 className="text-3xl font-serif font-light text-gray-900 mb-8">
                    L'Excellence en 4 Étapes
                  </h2>
                  <div className="space-y-8">
                    {savoirFaire.map((step, index) => (
                      <div key={index} className="flex items-start space-x-6 group">
                        <div className="flex-shrink-0 w-16 h-16 bg-gradient-to-br from-purple-600 to-pink-600 rounded-2xl flex items-center justify-center text-white transform group-hover:scale-110 transition-transform duration-300">
                          {step.icon}
                        </div>
                        <div className="flex-1">
                          <div className="text-sm text-purple-600 font-light mb-1">Étape {step.step}</div>
                          <h3 className="text-xl font-serif font-light text-gray-900 mb-2">{step.title}</h3>
                          <p className="text-gray-600 font-light mb-3 leading-relaxed">{step.description}</p>
                          <div className="flex items-center space-x-2 text-sm text-gray-500">
                            <Clock size={14} />
                            <span>{step.duration}</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Chiffres clés */}
                <div className="bg-white rounded-3xl p-8 shadow-sm">
                  <h3 className="text-2xl font-serif font-light text-gray-900 mb-8 text-center">
                    Notre Héritage
                  </h3>
                  <div className="grid grid-cols-2 gap-6">
                    <div className="text-center">
                      <div className="text-3xl font-light text-purple-600 mb-2">25+</div>
                      <div className="text-gray-600 font-light">Années d'Expertise</div>
                    </div>
                    <div className="text-center">
                      <div className="text-3xl font-light text-purple-600 mb-2">500+</div>
                      <div className="text-gray-600 font-light">Créations Uniques</div>
                    </div>
                    <div className="text-center">
                      <div className="text-3xl font-light text-purple-600 mb-2">98%</div>
                      <div className="text-gray-600 font-light">Clients Satisfaits</div>
                    </div>
                    <div className="text-center">
                      <div className="text-3xl font-light text-purple-600 mb-2">15</div>
                      <div className="text-gray-600 font-light">Artisans Experts</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Témoignages */}
              <div>
                <h2 className="text-3xl font-serif font-light text-gray-900 mb-12 text-center">
                  Ils Nous Font <span className="italic">Confiance</span>
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  {testimonials.map((testimonial, index) => (
                    <div key={index} className="bg-white rounded-3xl p-8 shadow-sm hover:shadow-lg transition-all duration-300">
                      <div className="flex mb-4">
                        {renderStars(testimonial.rating)}
                      </div>
                      <Quote size={24} className="text-purple-200 mb-4" />
                      <p className="text-gray-600 font-light mb-6 leading-relaxed italic">
                        "{testimonial.content}"
                      </p>
                      <div>
                        <div className="font-serif font-light text-gray-900">{testimonial.name}</div>
                        <div className="text-sm text-gray-500 font-light">{testimonial.role}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>
        );

      case 'contact':
        return (
          <section id="contact" className="py-20 min-h-screen">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                <div>
                  <h1 className="text-4xl md:text-5xl font-serif font-light text-gray-900 mb-6">
                    Une <span className="italic">Rencontre</span> Exclusive
                  </h1>
                  <p className="text-xl text-gray-600 font-light mb-8 leading-relaxed">
                    Discutons de votre projet dans l'intimité de notre showroom parisien. 
                    Chaque collaboration commence par un échange personnalisé.
                  </p>

                  <div className="space-y-6">
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-gradient-to-br from-purple-600 to-pink-600 rounded-2xl flex items-center justify-center">
                        <Phone size={24} className="text-white" />
                      </div>
                      <div>
                        <div className="font-serif font-light text-gray-900 text-lg">{companyInfo.phone}</div>
                        <div className="text-gray-600 font-light">Téléphone</div>
                      </div>
                    </div>

                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-gradient-to-br from-purple-600 to-pink-600 rounded-2xl flex items-center justify-center">
                        <Mail size={24} className="text-white" />
                      </div>
                      <div>
                        <div className="font-serif font-light text-gray-900 text-lg">{companyInfo.email}</div>
                        <div className="text-gray-600 font-light">Email</div>
                      </div>
                    </div>

                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-gradient-to-br from-purple-600 to-pink-600 rounded-2xl flex items-center justify-center">
                        <MapPin size={24} className="text-white" />
                      </div>
                      <div>
                        <div className="font-serif font-light text-gray-900 text-lg">{companyInfo.address}</div>
                        <div className="text-gray-600 font-light">Showroom Parisien</div>
                      </div>
                    </div>
                  </div>

                  {/* Horaires */}
                  <div className="mt-8 p-6 bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl">
                    <h3 className="font-serif font-light text-gray-900 mb-4">Horaires de Visite</h3>
                    <div className="space-y-2 text-gray-600 font-light">
                      <div className="flex justify-between">
                        <span>Lundi - Vendredi</span>
                        <span>10h - 18h</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Samedi</span>
                        <span>11h - 17h</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Dimanche</span>
                        <span>Sur rendez-vous</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Formulaire de contact */}
                <div className="bg-white rounded-3xl shadow-2xl p-12">
                  <h2 className="text-3xl font-serif font-light text-gray-900 mb-6">
                    Prendre <span className="italic">Rendez-vous</span>
                  </h2>
                  <form className="space-y-6">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-light text-gray-700 mb-2">
                          Prénom *
                        </label>
                        <input 
                          type="text" 
                          className="w-full px-4 py-3 border-b border-gray-300 focus:border-purple-600 outline-none bg-transparent transition-colors font-light"
                          placeholder="Votre prénom"
                          required
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-light text-gray-700 mb-2">
                          Nom *
                        </label>
                        <input 
                          type="text" 
                          className="w-full px-4 py-3 border-b border-gray-300 focus:border-purple-600 outline-none bg-transparent transition-colors font-light"
                          placeholder="Votre nom"
                          required
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-light text-gray-700 mb-2">
                        Email *
                      </label>
                      <input 
                        type="email" 
                        className="w-full px-4 py-3 border-b border-gray-300 focus:border-purple-600 outline-none bg-transparent transition-colors font-light"
                        placeholder="votre@email.com"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-light text-gray-700 mb-2">
                        Téléphone
                      </label>
                      <input 
                        type="tel" 
                        className="w-full px-4 py-3 border-b border-gray-300 focus:border-purple-600 outline-none bg-transparent transition-colors font-light"
                        placeholder="+33 1 23 45 67 89"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-light text-gray-700 mb-2">
                        Votre Projet *
                      </label>
                      <textarea 
                        rows="6"
                        className="w-full px-4 py-3 border-b border-gray-300 focus:border-purple-600 outline-none bg-transparent transition-colors font-light resize-none"
                        placeholder="Décrivez-nous votre projet, vos inspirations et vos attentes..."
                        required
                      ></textarea>
                    </div>
                    <button 
                      type="submit"
                      className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white py-4 rounded-full font-light hover:shadow-xl transition-all duration-300 flex items-center justify-center space-x-2"
                    >
                      <Calendar size={20} />
                      <span>Demander un Rendez-vous</span>
                    </button>
                  </form>
                </div>
              </div>
            </div>
          </section>
        );

      default:
        return (
          <section id="accueil" className="min-h-screen flex items-center justify-center">
            <div className="text-center">
              <h1 className="text-4xl font-serif font-light text-gray-900">Bienvenue chez {companyInfo.name}</h1>
              <p className="text-gray-600 font-light mt-4">Utilisez la navigation pour explorer notre univers</p>
            </div>
          </section>
        );
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Header Luxueux */}
      <header className="bg-white/80 backdrop-blur-md sticky top-0 z-50 border-b border-gray-200/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            {/* Logo Élégant */}
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-gradient-to-br from-purple-600 to-pink-600 rounded-2xl flex items-center justify-center shadow-lg">
                <span className="text-white font-bold text-xl">L</span>
              </div>
              <div>
                <h1 className="text-2xl font-serif font-bold text-gray-900">
                  {companyInfo.name}
                </h1>
                <p className="text-sm text-gray-600 font-light">
                  {companyInfo.tagline}
                </p>
              </div>
            </div>

            {/* Navigation Élégante */}
            <nav className="hidden md:flex items-center space-x-8">
              {[
                { id: 'accueil', label: 'Accueil' },
                { id: 'collections', label: 'Collections' },
                { id: 'savoir-faire', label: 'Savoir-Faire' },
                { id: 'contact', label: 'Contact' }
              ].map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={`font-light transition-colors duration-300 ${
                    activeSection === item.id 
                      ? 'text-purple-600' 
                      : 'text-gray-700 hover:text-purple-600'
                  }`}
                >
                  {item.label}
                </button>
              ))}
              <button 
                onClick={() => scrollToSection('contact')}
                className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-6 py-2 rounded-full font-light hover:shadow-lg transition-all duration-300"
              >
                Prendre Rendez-vous
              </button>
            </nav>

            <button
              className="md:hidden text-gray-700"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {/* Menu Mobile */}
          {isMenuOpen && (
            <div className="md:hidden py-6 border-t border-gray-200/50">
              <div className="flex flex-col space-y-4">
                {[
                  { id: 'accueil', label: 'Accueil' },
                  { id: 'collections', label: 'Collections' },
                  { id: 'savoir-faire', label: 'Savoir-Faire' },
                  { id: 'contact', label: 'Contact' }
                ].map((item) => (
                  <button
                    key={item.id}
                    onClick={() => scrollToSection(item.id)}
                    className={`text-left text-lg font-light py-2 transition-colors ${
                      activeSection === item.id 
                        ? 'text-purple-600' 
                        : 'text-gray-700 hover:text-purple-600'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
                <button 
                  onClick={() => scrollToSection('contact')}
                  className="bg-gradient-to-r from-purple-600 to-pink-600 text-white py-3 rounded-full font-light mt-4"
                >
                  Prendre Rendez-vous
                </button>
              </div>
            </div>
          )}
        </div>
      </header>

      <main>
        {renderSection()}
      </main>

      {/* Footer Luxueux */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {/* Company */}
            <div className="md:col-span-2">
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-10 h-10 bg-gradient-to-br from-purple-600 to-pink-600 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold">L</span>
                </div>
                <div>
                  <div className="text-xl font-serif font-light">{companyInfo.name}</div>
                  <div className="text-gray-400 text-sm font-light">{companyInfo.tagline}</div>
                </div>
              </div>
              <p className="text-gray-400 font-light mb-6 max-w-md">
                Depuis plus de 25 ans, nous créons des pièces d'exception où l'artisanat 
                rencontre l'innovation pour offrir une expérience sensorielle unique.
              </p>
              <div className="flex space-x-4">
                <button className="text-gray-400 hover:text-white transition-colors">
                  <Instagram size={20} />
                </button>
                <button className="text-gray-400 hover:text-white transition-colors">
                  <Facebook size={20} />
                </button>
                <button className="text-gray-400 hover:text-white transition-colors">
                  <Twitter size={20} />
                </button>
              </div>
            </div>

            {/* Navigation */}
            <div>
              <h3 className="font-serif font-light mb-4">Navigation</h3>
              <ul className="space-y-2 text-gray-400 font-light">
                {['accueil', 'collections', 'savoir-faire', 'contact'].map((item) => (
                  <li key={item}>
                    <button 
                      onClick={() => scrollToSection(item)}
                      className="hover:text-white transition-colors capitalize"
                    >
                      {item}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h3 className="font-serif font-light mb-4">Contact</h3>
              <div className="space-y-3 text-gray-400 font-light">
                <div className="flex items-center space-x-2">
                  <Phone size={16} />
                  <span>{companyInfo.phone}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Mail size={16} />
                  <span>{companyInfo.email}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <MapPin size={16} />
                  <span>{companyInfo.address}</span>
                </div>
              </div>
            </div>
          </div>

          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400 font-light">
            <p>&copy; 2024 {companyInfo.name}. Tous droits réservés.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default EleganceProDemo;