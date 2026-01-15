import React, { useState } from 'react';
import { Phone, Mail, MapPin, Menu, X, Star, ShoppingCart, Search, Heart, Share2, Clock, Truck, Shield, User, Package, Headphones, ArrowRight, Home, Tag, Award, HelpCircle } from 'lucide-react';

const ModernShopDemo = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('accueil');
  const [cartItems, setCartItems] = useState(2);
  const [wishlistItems, setWishlistItems] = useState(3);

  const shopInfo = {
    name: "Boutique Moderne",
    tagline: "Votre shopping en ligne de confiance",
    phone: "+33 1 56 78 90 12",
    email: "contact@boutiquemoderne.com",
    address: "45 Rue du Commerce, 75001 Paris",
    openingHours: "Lun-Sam: 9h-20h | Dim: 10h-18h"
  };

  const categories = [
    { id: 'electronique', name: 'Électronique', icon: '📱', count: 45 },
    { id: 'mode', name: 'Mode', icon: '👕', count: 89 },
    { id: 'maison', name: 'Maison', icon: '🏠', count: 67 },
    { id: 'sport', name: 'Sport', icon: '⚽', count: 34 },
    { id: 'beaute', name: 'Beauté', icon: '💄', count: 56 },
    { id: 'livres', name: 'Livres', icon: '📚', count: 123 }
  ];

  const products = {
    nouveaux: [
      {
        id: 1,
        name: "Smartphone Premium",
        price: 699,
        originalPrice: 799,
        image: "📱",
        category: "Électronique",
        rating: 4.5,
        reviews: 124,
        badge: "Nouveau",
        description: "Smartphone haut de gamme avec écran AMOLED 6.7 pouces, triple appareil photo et batterie longue durée."
      },
      {
        id: 2,
        name: "Casque Audio Pro",
        price: 199,
        originalPrice: 249,
        image: "🎧",
        category: "Audio",
        rating: 4.8,
        reviews: 89,
        badge: "Nouveau",
        description: "Casque sans fil avec réduction de bruit active et autonomie de 30 heures."
      }
    ],
    promotions: [
      {
        id: 3,
        name: "Montre Connectée",
        price: 299,
        originalPrice: 349,
        image: "⌚",
        category: "Accessoires",
        rating: 4.3,
        reviews: 67,
        badge: "Promo",
        description: "Montre connectée avec suivi d'activité, monitoring du sommeil et notifications intelligentes."
      },
      {
        id: 4,
        name: "Enceinte Bluetooth",
        price: 129,
        originalPrice: 159,
        image: "🔊",
        category: "Audio",
        rating: 4.6,
        reviews: 203,
        badge: "Promo",
        description: "Enceinte portable avec son stéréo, résistance à l'eau et autonomie de 12 heures."
      },
      {
        id: 5,
        name: "Tablette Graphique",
        price: 399,
        originalPrice: 499,
        image: "✏️",
        category: "Électronique",
        rating: 4.7,
        reviews: 45,
        badge: "Promo",
        description: "Tablette graphique professionnelle avec stylet sensible à la pression et écran haute résolution."
      }
    ],
    bestsellers: [
      {
        id: 6,
        name: "Ordinateur Portable",
        price: 899,
        originalPrice: 999,
        image: "💻",
        category: "Informatique",
        rating: 4.9,
        reviews: 312,
        badge: "Best Seller",
        description: "Ordinateur portable ultra-fin avec processeur rapide, SSD 512Go et écran tactile."
      },
      {
        id: 7,
        name: "Appareil Photo",
        price: 599,
        originalPrice: 699,
        image: "📷",
        category: "Photo",
        rating: 4.8,
        reviews: 178,
        badge: "Best Seller",
        description: "Appareil photo reflex avec objectif 18-55mm, vidéo 4K et connectivité Wi-Fi."
      }
    ]
  };

  const features = [
    {
      icon: <Truck size={24} />,
      title: "Livraison Rapide",
      description: "Livraison gratuite sous 48h"
    },
    {
      icon: <Shield size={24} />,
      title: "Paiement Sécurisé",
      description: "Transactions 100% sécurisées"
    },
    {
      icon: <Clock size={24} />,
      title: "Support 7j/7",
      description: "Assistance client dédiée"
    },
    {
      icon: <Package size={24} />,
      title: "Retours Faciles",
      description: "30 jours pour changer d'avis"
    }
  ];

  const faqItems = [
    {
      question: "Quels sont les délais de livraison ?",
      answer: "La livraison standard est offerte sous 48h. La livraison express est disponible en 24h pour 9,90 FCFA."
    },
    {
      question: "Puis-je retourner un article ?",
      answer: "Oui, vous avez 30 jours pour retourner tout article non utilisé dans son emballage d'origine."
    },
    {
      question: "Les paiements sont-ils sécurisés ?",
      answer: "Absolument. Nous utilisons le cryptage SSL et nos partenaires de paiement sont certifiés PCI DSS."
    },
    {
      question: "Proposez-vous la livraison internationale ?",
      answer: "Oui, nous livrons dans toute l'Europe. Les frais et délais varient selon la destination."
    }
  ];

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star 
        key={i} 
        size={14} 
        className={i < rating ? "text-yellow-400 fill-current" : "text-gray-300"} 
      />
    ));
  };

  const scrollToSection = (sectionId) => {
    setActiveSection(sectionId);
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMenuOpen(false);
  };

  const renderProductCard = (product) => (
    <div key={product.id} className="bg-white rounded-xl shadow-sm hover:shadow-md transition-all duration-300 p-4 group">
      {/* Badge */}
      {product.badge && (
        <div className={`absolute top-3 left-3 px-2 py-1 text-xs font-semibold rounded ${
          product.badge === 'Promo' ? 'bg-red-500 text-white' :
          product.badge === 'Nouveau' ? 'bg-blue-500 text-white' :
          'bg-yellow-500 text-white'
        }`}>
          {product.badge}
        </div>
      )}

      {/* Image du produit */}
      <div className="relative mb-4">
        <div className="w-full h-48 bg-gray-100 rounded-lg flex items-center justify-center text-4xl">
          {product.image}
        </div>
        <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity space-y-2">
          <button className="p-2 bg-white rounded-full shadow-md hover:bg-gray-50 transition-colors">
            <Heart size={16} />
          </button>
          <button className="p-2 bg-white rounded-full shadow-md hover:bg-gray-50 transition-colors">
            <Share2 size={16} />
          </button>
        </div>
      </div>

      {/* Informations produit */}
      <div className="space-y-2">
        <div className="text-sm text-gray-600">{product.category}</div>
        <h3 className="font-semibold text-gray-900 line-clamp-2">{product.name}</h3>
        
        {/* Rating */}
        <div className="flex items-center space-x-2">
          <div className="flex">
            {renderStars(product.rating)}
          </div>
          <span className="text-sm text-gray-600">({product.reviews})</span>
        </div>

        {/* Prix */}
        <div className="flex items-center space-x-2">
          <span className="text-xl font-bold text-gray-900">{product.price} FCFA</span>
          {product.originalPrice && (
            <span className="text-sm text-gray-500 line-through">{product.originalPrice} FCFA</span>
          )}
        </div>

        {/* Bouton d'action */}
        <button 
          onClick={() => setCartItems(prev => prev + 1)}
          className="w-full bg-green-600 text-white py-2 rounded-lg font-semibold hover:bg-green-700 transition-colors flex items-center justify-center space-x-2"
        >
          <ShoppingCart size={16} />
          <span>Ajouter au panier</span>
        </button>
      </div>
    </div>
  );

  const renderSection = () => {
    switch (activeSection) {
      case 'accueil':
        return (
          <>
            {/* Hero Section avec bannière promotionnelle */}
            <section id="accueil" className="bg-gradient-to-r from-green-600 to-green-500 text-white py-12">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                <h1 className="text-4xl md:text-5xl font-bold mb-4">
                  Les Meilleurs Produits
                  <br />
                  <span className="text-yellow-300">jusqu'à -50%</span>
                </h1>
                <p className="text-xl mb-8 opacity-90">
                  Découvrez notre sélection exclusive avec des offres limitées
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <button 
                    onClick={() => scrollToSection('promotions')}
                    className="bg-white text-green-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
                  >
                    Voir les Promotions
                  </button>
                  <button 
                    onClick={() => scrollToSection('nouveautes')}
                    className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white/10 transition-colors"
                  >
                    Nouveautés
                  </button>
                </div>
              </div>
            </section>

            {/* Features */}
            <section className="py-8 bg-white">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  {features.map((feature, index) => (
                    <div key={index} className="flex items-center justify-center space-x-3 p-4">
                      <div className="text-green-600">
                        {feature.icon}
                      </div>
                      <div>
                        <div className="font-semibold text-gray-900">{feature.title}</div>
                        <div className="text-sm text-gray-600">{feature.description}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* Nouveautés */}
            <section className="py-12">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center mb-8">
                  <h2 className="text-3xl font-bold text-gray-900">Nouveautés</h2>
                  <button 
                    onClick={() => scrollToSection('nouveautes')}
                    className="text-green-600 font-semibold hover:text-green-700 transition-colors flex items-center space-x-1"
                  >
                    <span>Voir tout</span>
                    <ArrowRight size={16} />
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-6">
                  {products.nouveaux.map(renderProductCard)}
                </div>
              </div>
            </section>

            {/* Promotions */}
            <section id="promotions-preview" className="py-12 bg-gray-50">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center mb-8">
                  <h2 className="text-3xl font-bold text-gray-900">Promotions du Moment</h2>
                  <button 
                    onClick={() => scrollToSection('promotions')}
                    className="text-green-600 font-semibold hover:text-green-700 transition-colors flex items-center space-x-1"
                  >
                    <span>Toutes les promos</span>
                    <ArrowRight size={16} />
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {products.promotions.map(renderProductCard)}
                </div>
              </div>
            </section>
          </>
        );

      case 'nouveautes':
        return (
          <section id="nouveautes" className="py-12 min-h-screen">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center mb-12">
                <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                  Nos <span className="text-green-600">Nouveautés</span>
                </h1>
                <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                  Découvrez les derniers produits ajoutés à notre catalogue
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {[...products.nouveaux, ...products.promotions.slice(0, 2)].map(renderProductCard)}
              </div>

              <div className="text-center mt-12">
                <button className="bg-green-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-green-700 transition-colors">
                  Charger plus de produits
                </button>
              </div>
            </div>
          </section>
        );

      case 'promotions':
        return (
          <section id="promotions" className="py-12 min-h-screen">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center mb-12">
                <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                  <span className="text-red-500">Promotions</span> Exceptionnelles
                </h1>
                <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                  Profitez de réductions allant jusqu'à 50% sur une sélection de produits
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {products.promotions.map(renderProductCard)}
              </div>

              {/* Compte à rebours */}
              <div className="bg-red-50 border border-red-200 rounded-2xl p-8 text-center mt-12">
                <h3 className="text-2xl font-bold text-red-600 mb-4">⏰ Offre limitée dans le temps !</h3>
                <div className="flex justify-center space-x-4 text-2xl font-bold text-gray-900">
                  <div className="bg-white px-4 py-2 rounded-lg shadow">02</div>
                  <div className="bg-white px-4 py-2 rounded-lg shadow">16</div>
                  <div className="bg-white px-4 py-2 rounded-lg shadow">45</div>
                  <div className="bg-white px-4 py-2 rounded-lg shadow">30</div>
                </div>
                <div className="flex justify-center space-x-4 text-sm text-gray-600 mt-2">
                  <span>Jours</span>
                  <span>Heures</span>
                  <span>Minutes</span>
                  <span>Secondes</span>
                </div>
              </div>
            </div>
          </section>
        );

      case 'categories':
        return (
          <section id="categories" className="py-12 min-h-screen">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center mb-12">
                <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                  Par <span className="text-green-600">Catégories</span>
                </h1>
                <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                  Explorez nos produits par catégorie
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {categories.map((category) => (
                  <div key={category.id} className="bg-white rounded-2xl shadow-sm hover:shadow-md transition-all p-6 group cursor-pointer">
                    <div className="flex items-center space-x-4">
                      <div className="text-4xl">{category.icon}</div>
                      <div className="flex-1">
                        <h3 className="text-xl font-bold text-gray-900 mb-2">{category.name}</h3>
                        <p className="text-gray-600">{category.count} produits</p>
                      </div>
                      <ArrowRight size={20} className="text-gray-400 group-hover:text-green-600 transition-colors" />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        );

      case 'compte':
        return (
          <section id="compte" className="py-12 min-h-screen">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center mb-12">
                <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                  Mon <span className="text-green-600">Compte</span>
                </h1>
                <p className="text-xl text-gray-600">Gérez vos informations personnelles et vos commandes</p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Navigation compte */}
                <div className="lg:col-span-1">
                  <div className="bg-white rounded-2xl shadow-sm p-6 space-y-4">
                    <button className="w-full text-left p-3 rounded-lg bg-green-50 text-green-600 font-semibold">
                      📋 Mes Commandes
                    </button>
                    <button className="w-full text-left p-3 rounded-lg hover:bg-gray-50 text-gray-700">
                      ❤️ Mes Favoris ({wishlistItems})
                    </button>
                    <button className="w-full text-left p-3 rounded-lg hover:bg-gray-50 text-gray-700">
                      👤 Informations Personnelles
                    </button>
                    <button className="w-full text-left p-3 rounded-lg hover:bg-gray-50 text-gray-700">
                      🔐 Mot de Passe
                    </button>
                    <button className="w-full text-left p-3 rounded-lg hover:bg-gray-50 text-gray-700">
                      📍 Adresses
                    </button>
                  </div>
                </div>

                {/* Contenu principal */}
                <div className="lg:col-span-2">
                  <div className="bg-white rounded-2xl shadow-sm p-8">
                    <h2 className="text-2xl font-bold text-gray-900 mb-6">Mes Commandes Récentes</h2>
                    
                    <div className="space-y-4">
                      <div className="flex items-center justify-between p-4 border rounded-lg">
                        <div>
                          <div className="font-semibold text-gray-900">Commande #BCK-7842</div>
                          <div className="text-sm text-gray-600">Passée le 15 mars 2024</div>
                        </div>
                        <div className="text-right">
                          <div className="font-bold text-gray-900">247,98 FCFA</div>
                          <div className="text-sm text-green-600">Livrée</div>
                        </div>
                      </div>

                      <div className="flex items-center justify-between p-4 border rounded-lg">
                        <div>
                          <div className="font-semibold text-gray-900">Commande #BCK-7791</div>
                          <div className="text-sm text-gray-600">Passée le 8 mars 2024</div>
                        </div>
                        <div className="text-right">
                          <div className="font-bold text-gray-900">156,50 FCFA</div>
                          <div className="text-sm text-green-600">Livrée</div>
                        </div>
                      </div>
                    </div>

                    <div className="mt-8 p-4 bg-green-50 rounded-lg">
                      <div className="flex items-center space-x-3">
                        <Award size={24} className="text-green-600" />
                        <div>
                          <div className="font-semibold text-green-900">Client Fidèle</div>
                          <div className="text-sm text-green-700">Vous avez effectué 8 commandes chez nous</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        );

      case 'aide':
        return (
          <section id="aide" className="py-12 min-h-screen">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center mb-12">
                <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                  Centre d'<span className="text-green-600">Aide</span>
                </h1>
                <p className="text-xl text-gray-600">Nous sommes là pour vous aider</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
                <div className="bg-white rounded-2xl shadow-sm p-8 text-center hover:shadow-md transition-shadow">
                  <Headphones size={48} className="mx-auto text-green-600 mb-4" />
                  <h3 className="text-xl font-bold text-gray-900 mb-4">Service Client</h3>
                  <p className="text-gray-600 mb-6">Notre équipe est disponible 7j/7 pour répondre à vos questions</p>
                  <button className="bg-green-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-green-700 transition-colors">
                    Nous Contacter
                  </button>
                </div>

                <div className="bg-white rounded-2xl shadow-sm p-8 text-center hover:shadow-md transition-shadow">
                  <Package size={48} className="mx-auto text-green-600 mb-4" />
                  <h3 className="text-xl font-bold text-gray-900 mb-4">Suivi de Commande</h3>
                  <p className="text-gray-600 mb-6">Suivez votre colis en temps réel et gélez vos retours</p>
                  <button className="bg-green-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-green-700 transition-colors">
                    Suivre ma Commande
                  </button>
                </div>
              </div>

              {/* FAQ */}
              <div className="bg-white rounded-2xl shadow-sm p-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Questions Fréquentes</h2>
                <div className="space-y-4">
                  {faqItems.map((faq, index) => (
                    <div key={index} className="border-b pb-4 last:border-b-0">
                      <h3 className="font-semibold text-gray-900 mb-2">{faq.question}</h3>
                      <p className="text-gray-600">{faq.answer}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>
        );

      default:
        return (
          <section id="accueil" className="min-h-screen flex items-center justify-center">
            <div className="text-center">
              <h1 className="text-4xl font-bold text-gray-900">Bienvenue chez {shopInfo.name}</h1>
              <p className="text-gray-600 mt-4">Utilisez la navigation pour explorer nos produits</p>
            </div>
          </section>
        );
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header avec barre de promotion */}
      <div className="bg-green-600 text-white text-center py-2 text-sm">
        🎉 Livraison offerte dès 50 FCFA d'achat | Code: LIVRAISON24
      </div>

      {/* Navigation principale */}
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo et nom */}
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-br from-green-600 to-green-500 rounded-lg flex items-center justify-center">
                <ShoppingCart size={20} className="text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900">{shopInfo.name}</h1>
                <p className="text-xs text-gray-600 hidden sm:block">{shopInfo.tagline}</p>
              </div>
            </div>

            {/* Barre de recherche - Desktop */}
            <div className="hidden md:flex flex-1 max-w-lg mx-8">
              <div className="relative w-full">
                <input 
                  type="text" 
                  placeholder="Rechercher un produit..."
                  className="w-full pl-4 pr-10 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
                />
                <Search size={18} className="absolute right-3 top-2.5 text-gray-400" />
              </div>
            </div>

            {/* Actions utilisateur */}
            <div className="flex items-center space-x-4">
              {/* Compte */}
              <button 
                onClick={() => scrollToSection('compte')}
                className="hidden sm:flex items-center space-x-1 text-gray-700 hover:text-green-600 transition-colors"
              >
                <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center">
                  <User size={16} />
                </div>
                <span className="text-sm hidden lg:block">Mon Compte</span>
              </button>

              {/* Favoris */}
              <button className="text-gray-700 hover:text-green-600 transition-colors relative">
                <Heart size={20} />
                <span className="absolute -top-1 -right-1 bg-green-500 text-white text-xs rounded-full w-4 h-4 flex items-center justify-center">
                  {wishlistItems}
                </span>
              </button>

              {/* Panier */}
              <button className="text-gray-700 hover:text-green-600 transition-colors relative">
                <ShoppingCart size={20} />
                {cartItems > 0 && (
                  <span className="absolute -top-1 -right-1 bg-green-500 text-white text-xs rounded-full w-4 h-4 flex items-center justify-center">
                    {cartItems}
                  </span>
                )}
              </button>

              {/* Menu mobile */}
              <button 
                className="md:hidden text-gray-700"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
              >
                {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>

          {/* Barre de recherche - Mobile */}
          <div className="md:hidden pb-4">
            <div className="relative">
              <input 
                type="text" 
                placeholder="Rechercher un produit..."
                className="w-full pl-4 pr-10 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
              />
              <Search size={18} className="absolute right-3 top-2.5 text-gray-400" />
            </div>
          </div>

          {/* Navigation catégories */}
          <nav className="hidden md:flex items-center justify-center space-x-8 py-4 border-t">
            {[
              { id: 'accueil', label: 'Accueil', icon: <Home size={16} /> },
              { id: 'nouveautes', label: 'Nouveautés', icon: <Tag size={16} /> },
              { id: 'promotions', label: 'Promotions', icon: <Award size={16} /> },
              { id: 'categories', label: 'Catégories', icon: <Package size={16} /> },
              { id: 'compte', label: 'Mon Compte', icon: <User size={16} /> },
              { id: 'aide', label: 'Aide', icon: <HelpCircle size={16} /> }
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className={`flex items-center space-x-1 text-sm font-medium transition-colors ${
                  activeSection === item.id 
                    ? 'text-green-600' 
                    : 'text-gray-700 hover:text-green-600'
                }`}
              >
                {item.icon}
                <span>{item.label}</span>
              </button>
            ))}
          </nav>

          {/* Menu mobile étendu */}
          {isMenuOpen && (
            <div className="md:hidden py-4 border-t">
              <div className="grid grid-cols-2 gap-4">
                {[
                  { id: 'accueil', label: 'Accueil' },
                  { id: 'nouveautes', label: 'Nouveautés' },
                  { id: 'promotions', label: 'Promotions' },
                  { id: 'categories', label: 'Catégories' },
                  { id: 'compte', label: 'Mon Compte' },
                  { id: 'aide', label: 'Aide' }
                ].map((item) => (
                  <button
                    key={item.id}
                    onClick={() => scrollToSection(item.id)}
                    className={`text-left text-sm font-medium py-2 transition-colors ${
                      activeSection === item.id 
                        ? 'text-green-600' 
                        : 'text-gray-700 hover:text-green-600'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </header>

      <main>
        {renderSection()}
      </main>

      {/* Section newsletter */}
      <section className="py-12 bg-gray-900 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">Restez Informé</h2>
          <p className="text-gray-300 mb-6">
            Inscrivez-vous à notre newsletter pour recevoir nos offres exclusives en avant-première
          </p>
          <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <input 
              type="email" 
              placeholder="Votre email"
              className="flex-1 px-4 py-3 rounded-lg bg-gray-800 border border-gray-700 focus:ring-2 focus:ring-green-500 focus:border-green-500 text-white"
            />
            <button className="bg-green-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-green-700 transition-colors">
              S'inscrire
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white border-t">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {/* Informations boutique */}
            <div>
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-10 h-10 bg-gradient-to-br from-green-600 to-green-500 rounded-lg flex items-center justify-center">
                  <ShoppingCart size={20} className="text-white" />
                </div>
                <div className="text-xl font-bold text-gray-900">{shopInfo.name}</div>
              </div>
              <p className="text-gray-600 mb-4">{shopInfo.tagline}</p>
              <div className="text-sm text-gray-600">
                <div>{shopInfo.phone}</div>
                <div>{shopInfo.email}</div>
              </div>
            </div>

            {/* Liens rapides */}
            <div>
              <h3 className="font-semibold text-gray-900 mb-4">Boutique</h3>
              <ul className="space-y-2 text-gray-600">
                {['accueil', 'nouveautes', 'promotions', 'categories'].map((item) => (
                  <li key={item}>
                    <button 
                      onClick={() => scrollToSection(item)}
                      className="hover:text-green-600 transition-colors capitalize"
                    >
                      {item}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Service client */}
            <div>
              <h3 className="font-semibold text-gray-900 mb-4">Aide</h3>
              <ul className="space-y-2 text-gray-600">
                <li><button onClick={() => scrollToSection('aide')} className="hover:text-green-600 transition-colors">Contact</button></li>
                <li><button onClick={() => scrollToSection('aide')} className="hover:text-green-600 transition-colors">Livraison</button></li>
                <li><button onClick={() => scrollToSection('aide')} className="hover:text-green-600 transition-colors">Retours</button></li>
                <li><button onClick={() => scrollToSection('aide')} className="hover:text-green-600 transition-colors">FAQ</button></li>
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h3 className="font-semibold text-gray-900 mb-4">Contact</h3>
              <div className="space-y-2 text-gray-600">
                <div className="flex items-center space-x-2">
                  <Phone size={16} />
                  <span>{shopInfo.phone}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Mail size={16} />
                  <span>{shopInfo.email}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <MapPin size={16} />
                  <span>{shopInfo.address}</span>
                </div>
                <div className="text-sm mt-4">
                  {shopInfo.openingHours}
                </div>
              </div>
            </div>
          </div>

          <div className="border-t mt-8 pt-8 text-center text-gray-600">
            <p>&copy; 2024 {shopInfo.name}. Tous droits réservés.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default ModernShopDemo;