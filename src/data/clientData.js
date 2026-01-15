// ========================================
// CONFIGURATION CLIENT - À PERSONNALISER
// ========================================

export const clientData = {
  // Informations de base
  businessName: "Élégance Boutique",
  tagline: "Votre destination shopping de confiance",
  description: "Depuis 2020, nous offrons des produits de qualité exceptionnelle avec un service client irréprochable.",
  
  // Coordonnées
  contact: {
    phone: "+225 07 XX XX XX XX",
    email: "contact@elegance.ci",
    address: "Cocody, Abidjan, Côte d'Ivoire",
    whatsapp: "2250700000000", // Format: code pays + numéro sans espaces
  },
  
  // Réseaux sociaux
  social: {
    facebook: "https://facebook.com/votreprofil",
    instagram: "https://instagram.com/votreprofil",
    twitter: "https://twitter.com/votreprofil",
    linkedin: "https://linkedin.com/in/votreprofil",
  },
  
  // Hero Section
  hero: {
    title: "Découvrez l'Excellence",
    subtitle: "Des produits de qualité premium pour tous vos besoins. Nous vous accompagnons vers le succès.",
    ctaText: "Découvrir nos services",
    ctaLink: "#services",
    backgroundImage: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1920&q=80",
  },
  
  // Services/Fonctionnalités
  features: [
    {
      title: "Qualité Premium",
      description: "Nous sélectionnons uniquement les meilleurs produits pour vous garantir une satisfaction maximale.",
      icon: "award",
    },
    {
      title: "Livraison Rapide",
      description: "Service de livraison express dans toute la région. Recevez vos commandes en 24-48h.",
      icon: "truck",
    },
    {
      title: "Support 24/7",
      description: "Notre équipe est disponible à tout moment pour répondre à vos questions et besoins.",
      icon: "headphones",
    },
    {
      title: "Prix Compétitifs",
      description: "Les meilleurs prix du marché sans compromis sur la qualité de nos produits.",
      icon: "tag",
    },
  ],
  
  // Statistiques
  stats: [
    { number: "500+", label: "Clients Satisfaits" },
    { number: "5 ans", label: "D'Expérience" },
    { number: "1000+", label: "Produits Vendus" },
    { number: "100%", label: "Qualité Garantie" },
  ],
  
  // Galerie/Portfolio
  gallery: [
    {
      id: 1,
      title: "Produit Premium 1",
      category: "Électronique",
      image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&q=80",
      description: "Description du produit ou service"
    },
    {
      id: 2,
      title: "Service Excellence",
      category: "Services",
      image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&q=80",
      description: "Description du produit ou service"
    },
    {
      id: 3,
      title: "Collection Mode",
      category: "Mode",
      image: "https://images.unsplash.com/photo-1445205170230-053b83016050?w=800&q=80",
      description: "Description du produit ou service"
    },
    {
      id: 4,
      title: "Accessoires Premium",
      category: "Accessoires",
      image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&q=80",
      description: "Description du produit ou service"
    },
    {
      id: 5,
      title: "Technologie Avancée",
      category: "Électronique",
      image: "https://images.unsplash.com/photo-1525547719571-a2d4ac8945e2?w=800&q=80",
      description: "Description du produit ou service"
    },
    {
      id: 6,
      title: "Design Unique",
      category: "Mode",
      image: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=800&q=80",
      description: "Description du produit ou service"
    },
  ],
  
  // Tarifs (optionnel)
  pricing: [
    {
      name: "Basique",
      price: "15 000",
      currency: "FCFA",
      period: "mois",
      features: [
        "Accès aux produits de base",
        "Support par email",
        "Livraison standard",
        "Garantie 30 jours",
      ],
      popular: false,
    },
    {
      name: "Premium",
      price: "35 000",
      currency: "FCFA",
      period: "mois",
      features: [
        "Accès à tous les produits",
        "Support prioritaire 24/7",
        "Livraison express gratuite",
        "Garantie 90 jours",
        "Réductions exclusives",
      ],
      popular: true,
    },
    {
      name: "Entreprise",
      price: "Sur devis",
      currency: "",
      period: "",
      features: [
        "Solutions personnalisées",
        "Account manager dédié",
        "Formation incluse",
        "Intégration complète",
        "Support illimité",
      ],
      popular: false,
    },
  ],
  
  // Témoignages (optionnel)
  testimonials: [
    {
      name: "Marie Kouassi",
      role: "Cliente Premium",
      content: "Service exceptionnel ! La qualité des produits et la rapidité de livraison sont impressionnantes.",
      avatar: "https://i.pravatar.cc/150?img=1",
      rating: 5,
    },
    {
      name: "Jean Koné",
      role: "Entrepreneur",
      content: "Je recommande vivement. L'équipe est professionnelle et toujours à l'écoute de nos besoins.",
      avatar: "https://i.pravatar.cc/150?img=2",
      rating: 5,
    },
    {
      name: "Aïcha Traoré",
      role: "Cliente Fidèle",
      content: "Cela fait 3 ans que je fais confiance à cette entreprise. Jamais déçue !",
      avatar: "https://i.pravatar.cc/150?img=3",
      rating: 5,
    },
  ],
  
  // À propos
  about: {
    title: "Qui Sommes-Nous ?",
    content: [
      "Fondée en 2020, notre entreprise s'est rapidement imposée comme une référence dans notre domaine. Notre mission est simple : offrir à nos clients des produits et services de qualité exceptionnelle.",
      "Avec une équipe passionnée et expérimentée, nous nous engageons à dépasser vos attentes à chaque interaction. Notre succès repose sur la satisfaction de nos clients et la qualité de nos produits.",
      "Aujourd'hui, nous sommes fiers de compter plus de 500 clients satisfaits et de continuer à innover pour vous offrir le meilleur."
    ],
    image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1200&q=80",
  },
  
  // Horaires d'ouverture
  openingHours: {
    weekdays: "Lun - Ven: 8h00 - 18h00",
    saturday: "Sam: 9h00 - 16h00",
    sunday: "Dim: Fermé",
  },
  
  // SEO
  seo: {
    title: "Élégance Boutique - Votre destination shopping premium",
    description: "Découvrez notre sélection de produits premium. Livraison rapide, service client 24/7, qualité garantie.",
    keywords: "boutique, premium, qualité, livraison, abidjan, côte d'ivoire",
  }
};

export default clientData;