import React, { useState } from "react";
import {
  Phone,
  Mail,
  MapPin,
  Menu,
  X,
  Rocket,
  Zap,
  Users,
  Target,
  ArrowRight,
  Play,
  Calendar,
  TrendingUp,
  Code,
  BarChart3,
  Lightbulb,
  Globe,
  Award,
  Clock,
  CheckCircle,
} from "lucide-react";

const StartupBoostDemo = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("accueil");

  const startupInfo = {
    name: "InnovateTech",
    tagline: "Propulsons votre idée vers le succès",
    phone: "+33 1 34 56 78 90",
    email: "hello@innovatetech.com",
    address: "15 Rue de l'Innovation, 75002 Paris",
  };

  const services = [
    {
      icon: <Rocket size={24} />,
      title: "Lancement Rapide",
      description:
        "MVP développé en 4 semaines avec les technologies les plus récentes",
    },
    {
      icon: <Zap size={24} />,
      title: "Scale Immédiat",
      description:
        "Architecture scalable prête pour la croissance exponentielle",
    },
    {
      icon: <Users size={24} />,
      title: "Équipe Dédiée",
      description: "Experts spécialisés dans le développement startup",
    },
    {
      icon: <Target size={24} />,
      title: "Focus Résultats",
      description: "Métriques et analytics intégrés dès le départ",
    },
  ];

  const processSteps = [
    {
      step: "01",
      title: "Discovery Session",
      description:
        "Analyse approfondie de votre idée et définition des objectifs",
      duration: "1 semaine",
    },
    {
      step: "02",
      title: "Prototypage",
      description: "Création du MVP avec les fonctionnalités essentielles",
      duration: "2 semaines",
    },
    {
      step: "03",
      title: "Développement",
      description: "Construction de la solution complète avec tests intensifs",
      duration: "3 semaines",
    },
    {
      step: "04",
      title: "Lancement & Scale",
      description: "Déploiement et préparation pour la croissance",
      duration: "1 semaine",
    },
  ];

  const portfolioItems = [
    {
      name: "FoodDelivery Pro",
      category: "Application Mobile",
      description:
        "Plateforme de livraison de nourriture avec IA de recommandation",
      results: "+300% de croissance en 6 mois",
      image: "🍔",
    },
    {
      name: "FinTech Solutions",
      category: "Web App",
      description:
        "Solution bancaire digitale pour particuliers et professionnels",
      results: "Levée de 1.5M€ réussie",
      image: "💳",
    },
    {
      name: "HealthTrack",
      category: "SaaS",
      description: "Application de suivi médical et wellness avec analytics",
      results: "10k utilisateurs actifs",
      image: "❤️",
    },
  ];

  const blogPosts = [
    {
      title: "Les 5 erreurs à éviter lors du lancement de votre MVP",
      excerpt:
        "Découvrez comment optimiser votre produit minimum viable pour attirer les premiers investisseurs.",
      date: "15 Mars 2024",
      readTime: "5 min",
      category: "Lancement",
    },
    {
      title: "Scale-up : comment préparer votre infrastructure technique",
      excerpt:
        "Les bonnes pratiques pour une architecture qui scale avec votre croissance.",
      date: "12 Mars 2024",
      readTime: "7 min",
      category: "Technique",
    },
    {
      title:
        "Les métriques essentielles pour mesurer le succès de votre startup",
      excerpt:
        "Focus sur les KPI qui comptent vraiment pour les investisseurs.",
      date: "8 Mars 2024",
      readTime: "6 min",
      category: "Growth",
    },
    {
      title: "Comment pitcher efficacement devant des investisseurs",
      excerpt: "Notre guide complet pour un pitch qui marque les esprits.",
      date: "5 Mars 2024",
      readTime: "8 min",
      category: "Finance",
    },
  ];

  const metrics = [
    { number: "15+", label: "Startups Lancées" },
    { number: "2M€", label: "Levées de Fonds" },
    { number: "98%", label: "Satisfaction Clients" },
    { number: "4", label: "Semaines Moyennes" },
  ];

  const technologies = [
    "React/Next.js",
    "Node.js",
    "Python/Django",
    "React Native",
    "AWS",
    "MongoDB",
    "PostgreSQL",
    "Docker",
  ];

  const scrollToSection = (sectionId) => {
    setActiveSection(sectionId);
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
    setIsMenuOpen(false);
  };

  const renderSection = () => {
    switch (activeSection) {
      case "accueil":
        return (
          <>
            {/* Hero Section Énergique */}
            <section
              id="accueil"
              className="relative min-h-screen flex items-center justify-center overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-red-900/20 to-orange-900/10"></div>
              <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                {/* Badge d'innovation */}
                <div className="inline-flex items-center space-x-2 bg-gray-800/50 backdrop-blur-sm px-4 py-2 rounded-full mb-8 border border-gray-700">
                  <Zap size={16} className="text-orange-400" />
                  <span className="text-sm font-medium">
                    🚀 Startup Accelerator 2024
                  </span>
                </div>

                <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
                  De l'Idée au
                  <span className="block bg-gradient-to-r from-red-400 to-orange-400 bg-clip-text text-transparent">
                    Succès Scaling
                  </span>
                </h1>

                <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto leading-relaxed">
                  Nous transformons vos idées innovantes en produits digitaux
                  qui
                  <span className="text-orange-400 font-semibold">
                    {" "}
                    scale rapidement
                  </span>{" "}
                  et
                  <span className="text-red-400 font-semibold">
                    {" "}
                    captivent les marchés
                  </span>
                  .
                </p>

                <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
                  <button
                    onClick={() => scrollToSection("contact")}
                    className="group bg-gradient-to-r from-red-500 to-orange-500 text-white px-8 py-4 rounded-full font-semibold hover:shadow-2xl hover:scale-105 transition-all duration-300 flex items-center space-x-2"
                  >
                    <span>Démarrer Maintenant</span>
                    <ArrowRight
                      size={20}
                      className="group-hover:translate-x-1 transition-transform"
                    />
                  </button>
                  <button className="group border-2 border-gray-600 text-gray-300 px-8 py-4 rounded-full font-semibold hover:border-orange-500 hover:text-orange-400 transition-all duration-300 flex items-center space-x-2">
                    <Play size={20} />
                    <span>Voir la Démo</span>
                  </button>
                </div>

                {/* Métriques en temps réel */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-2xl mx-auto">
                  {metrics.map((metric, index) => (
                    <div key={index} className="text-center">
                      <div className="text-2xl md:text-3xl font-bold text-white mb-1">
                        {metric.number}
                      </div>
                      <div className="text-sm text-gray-400">
                        {metric.label}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* Services Innovants */}
            <section className="py-20 bg-gray-800/50">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                  <h2 className="text-4xl md:text-5xl font-bold mb-4">
                    Notre{" "}
                    <span className="bg-gradient-to-r from-red-400 to-orange-400 bg-clip-text text-transparent">
                      Méthode
                    </span>{" "}
                    Scaling
                  </h2>
                  <p className="text-xl text-gray-300 max-w-2xl mx-auto">
                    Une approche éprouvée pour lancer et faire grandir votre
                    startup technologique
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                  {services.map((service, index) => (
                    <div
                      key={index}
                      className="group bg-gray-800/30 backdrop-blur-sm rounded-2xl p-8 hover:bg-gray-800/50 border border-gray-700/50 hover:border-orange-500/30 transition-all duration-500 hover:transform hover:scale-105"
                    >
                      <div className="text-orange-400 mb-4 transform group-hover:scale-110 transition-transform duration-300">
                        {service.icon}
                      </div>
                      <h3 className="text-xl font-bold text-white mb-4">
                        {service.title}
                      </h3>
                      <p className="text-gray-400 leading-relaxed">
                        {service.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          </>
        );

      case "solutions":
        return (
          <section id="solutions" className="py-20 min-h-screen">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center mb-16">
                <h1 className="text-4xl md:text-5xl font-bold mb-4">
                  Nos{" "}
                  <span className="bg-gradient-to-r from-red-400 to-orange-400 bg-clip-text text-transparent">
                    Solutions
                  </span>
                </h1>
                <p className="text-xl text-gray-300 max-w-2xl mx-auto">
                  Des solutions sur mesure adaptées à chaque étape de votre
                  croissance
                </p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
                <div className="bg-gray-800/30 backdrop-blur-sm rounded-2xl p-8 border border-gray-700/50">
                  <div className="flex items-center space-x-3 mb-6">
                    <div className="w-12 h-12 bg-gradient-to-br from-red-500 to-orange-500 rounded-xl flex items-center justify-center">
                      <Lightbulb size={24} className="text-white" />
                    </div>
                    <h2 className="text-2xl font-bold text-white">
                      MVP Express
                    </h2>
                  </div>
                  <p className="text-gray-300 mb-6">
                    Lancez votre produit en 4 semaines avec l'essentiel pour
                    valider votre marché et attirer les premiers utilisateurs.
                  </p>
                  <div className="space-y-3">
                    {[
                      "Design UX/UI optimisé",
                      "Fonctionnalités core",
                      "Backend scalable",
                      "Dashboard analytics",
                      "Support technique",
                    ].map((feature, index) => (
                      <div key={index} className="flex items-center space-x-3">
                        <CheckCircle size={16} className="text-green-400" />
                        <span className="text-gray-300">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-gray-800/30 backdrop-blur-sm rounded-2xl p-8 border border-gray-700/50">
                  <div className="flex items-center space-x-3 mb-6">
                    <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl flex items-center justify-center">
                      <TrendingUp size={24} className="text-white" />
                    </div>
                    <h2 className="text-2xl font-bold text-white">Scale Pro</h2>
                  </div>
                  <p className="text-gray-300 mb-6">
                    Solution complète pour les startups en croissance avec
                    optimisation des performances et scaling automatique.
                  </p>
                  <div className="space-y-3">
                    {[
                      "Architecture microservices",
                      "CDN global",
                      "Base de données avancée",
                      "Monitoring 24/7",
                      "Équipe dédiée",
                    ].map((feature, index) => (
                      <div key={index} className="flex items-center space-x-3">
                        <CheckCircle size={16} className="text-green-400" />
                        <span className="text-gray-300">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Technologies */}
              <div className="text-center">
                <h3 className="text-2xl font-bold text-white mb-8">
                  Technologies Maîtrisées
                </h3>
                <div className="flex flex-wrap justify-center gap-4">
                  {technologies.map((tech, index) => (
                    <div
                      key={index}
                      className="bg-gray-800/50 px-4 py-2 rounded-full border border-gray-700 text-gray-300 hover:border-orange-500 hover:text-orange-400 transition-all"
                    >
                      {tech}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>
        );

      case "process":
        return (
          <section id="process" className="py-20 min-h-screen">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center mb-16">
                <h1 className="text-4xl md:text-5xl font-bold mb-4">
                  Notre{" "}
                  <span className="bg-gradient-to-r from-red-400 to-orange-400 bg-clip-text text-transparent">
                    Process
                  </span>
                </h1>
                <p className="text-xl text-gray-300 max-w-2xl mx-auto">
                  Un parcours structuré de 7 semaines pour transformer votre
                  idée en réalité
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                {processSteps.map((step, index) => (
                  <div key={index} className="relative">
                    <div className="bg-gray-800/30 backdrop-blur-sm rounded-2xl p-8 border border-gray-700/50 hover:border-orange-500/30 transition-all duration-300 h-full">
                      <div className="text-3xl font-bold text-orange-400 mb-4">
                        {step.step}
                      </div>
                      <h3 className="text-xl font-bold text-white mb-4">
                        {step.title}
                      </h3>
                      <p className="text-gray-300 mb-6">{step.description}</p>
                      <div className="flex items-center space-x-2 text-sm text-gray-400">
                        <Clock size={14} />
                        <span>{step.duration}</span>
                      </div>
                    </div>
                    {index < processSteps.length - 1 && (
                      <div className="hidden lg:block absolute top-1/2 -right-4 w-8 h-0.5 bg-orange-500/30 transform -translate-y-1/2"></div>
                    )}
                  </div>
                ))}
              </div>

              {/* Timeline pour mobile */}
              <div className="lg:hidden mt-12">
                <div className="space-y-8">
                  {processSteps.map((step, index) => (
                    <div key={index} className="flex items-start space-x-4">
                      <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-red-500 to-orange-500 rounded-full flex items-center justify-center">
                        <span className="text-white font-bold">
                          {step.step}
                        </span>
                      </div>
                      <div className="flex-1">
                        <h3 className="text-lg font-bold text-white mb-2">
                          {step.title}
                        </h3>
                        <p className="text-gray-300 mb-2">{step.description}</p>
                        <div className="flex items-center space-x-2 text-sm text-gray-400">
                          <Clock size={14} />
                          <span>{step.duration}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>
        );

      case "realisations":
        return (
          <section id="realisations" className="py-20 min-h-screen">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center mb-16">
                <h1 className="text-4xl md:text-5xl font-bold mb-4">
                  Nos{" "}
                  <span className="bg-gradient-to-r from-red-400 to-orange-400 bg-clip-text text-transparent">
                    Réalisations
                  </span>
                </h1>
                <p className="text-xl text-gray-300 max-w-2xl mx-auto">
                  Découvrez les startups que nous avons accompagnées vers le
                  succès
                </p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {portfolioItems.map((project, index) => (
                  <div
                    key={index}
                    className="bg-gray-800/30 backdrop-blur-sm rounded-2xl p-8 border border-gray-700/50 hover:border-orange-500/30 transition-all duration-300 group"
                  >
                    <div className="text-6xl mb-4 text-center">
                      {project.image}
                    </div>
                    <div className="text-sm text-orange-400 font-semibold mb-2">
                      {project.category}
                    </div>
                    <h3 className="text-xl font-bold text-white mb-4 group-hover:text-orange-400 transition-colors">
                      {project.name}
                    </h3>
                    <p className="text-gray-300 mb-6">{project.description}</p>
                    <div className="bg-gray-700/50 rounded-lg p-4">
                      <div className="text-green-400 font-semibold text-sm">
                        Résultat : {project.results}
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Témoignages */}
              <div className="mt-20">
                <h2 className="text-3xl font-bold text-white text-center mb-12">
                  Ils Nous Font Confiance
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="bg-gray-800/30 backdrop-blur-sm rounded-2xl p-8 border border-gray-700/50">
                    <div className="flex items-center space-x-4 mb-4">
                      <div className="w-12 h-12 bg-gradient-to-br from-red-500 to-orange-500 rounded-full flex items-center justify-center">
                        <span className="text-white font-bold">M</span>
                      </div>
                      <div>
                        <div className="font-bold text-white">Marie Dubois</div>
                        <div className="text-gray-400 text-sm">
                          CEO FoodDelivery Pro
                        </div>
                      </div>
                    </div>
                    <p className="text-gray-300 italic">
                      "InnovateTech a transformé notre idée en un produit
                      fonctionnel en seulement 4 semaines. Leur expertise
                      technique et leur compréhension du marché startup ont été
                      déterminantes."
                    </p>
                  </div>
                  <div className="bg-gray-800/30 backdrop-blur-sm rounded-2xl p-8 border border-gray-700/50">
                    <div className="flex items-center space-x-4 mb-4">
                      <div className="w-12 h-12 bg-gradient-to-br from-red-500 to-orange-500 rounded-full flex items-center justify-center">
                        <span className="text-white font-bold">P</span>
                      </div>
                      <div>
                        <div className="font-bold text-white">
                          Pierre Martin
                        </div>
                        <div className="text-gray-400 text-sm">
                          Founder FinTech Solutions
                        </div>
                      </div>
                    </div>
                    <p className="text-gray-300 italic">
                      "Le processus structuré et l'équipe dédiée ont fait toute
                      la différence. Nous avons levé 1.5M€ grâce au MVP qu'ils
                      ont développé pour nous."
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>
        );

      case "blog":
        return (
          <section id="blog" className="py-20 min-h-screen">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex justify-between items-center mb-12">
                <div>
                  <h1 className="text-4xl font-bold mb-4">
                    Insights{" "}
                    <span className="bg-gradient-to-r from-red-400 to-orange-400 bg-clip-text text-transparent">
                      Startup
                    </span>
                  </h1>
                  <p className="text-gray-400">
                    Les dernières tendances et conseils pour entrepreneurs
                  </p>
                </div>
                <button className="hidden md:flex items-center space-x-2 text-orange-400 hover:text-orange-300 transition-colors">
                  <span>Voir tout le blog</span>
                  <ArrowRight size={16} />
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {blogPosts.map((post, index) => (
                  <article
                    key={index}
                    className="bg-gray-800/30 backdrop-blur-sm rounded-2xl p-8 hover:bg-gray-800/50 border border-gray-700/50 hover:border-orange-500/30 transition-all duration-300 group"
                  >
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center space-x-4 text-sm text-gray-400">
                        <span>{post.date}</span>
                        <span>•</span>
                        <span>{post.readTime} de lecture</span>
                      </div>
                      <span className="text-xs bg-orange-500/20 text-orange-400 px-2 py-1 rounded-full">
                        {post.category}
                      </span>
                    </div>
                    <h3 className="text-xl font-bold text-white mb-4 group-hover:text-orange-400 transition-colors">
                      {post.title}
                    </h3>
                    <p className="text-gray-400 mb-6 leading-relaxed">
                      {post.excerpt}
                    </p>
                    <button className="text-orange-400 font-semibold hover:text-orange-300 transition-colors flex items-center space-x-2">
                      <span>Lire l'article</span>
                      <ArrowRight
                        size={16}
                        className="group-hover:translate-x-1 transition-transform"
                      />
                    </button>
                  </article>
                ))}
              </div>

              <div className="text-center mt-12">
                <button className="bg-gradient-to-r from-red-500 to-orange-500 text-white px-8 py-3 rounded-full font-semibold hover:shadow-lg transition-all">
                  Charger plus d'articles
                </button>
              </div>
            </div>
          </section>
        );

      case "contact":
        return (
          <section id="contact" className="py-20 min-h-screen">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                <div>
                  <h1 className="text-4xl md:text-5xl font-bold mb-6">
                    Parlons de{" "}
                    <span className="bg-gradient-to-r from-red-400 to-orange-400 bg-clip-text text-transparent">
                      Votre Projet
                    </span>
                  </h1>
                  <p className="text-xl text-gray-300 mb-8">
                    Prêt à transformer votre idée en succès ? Discutons de votre
                    vision et de comment nous pouvons vous aider à la
                    concrétiser.
                  </p>

                  <div className="space-y-6">
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-gradient-to-br from-red-500 to-orange-500 rounded-xl flex items-center justify-center">
                        <Phone size={24} className="text-white" />
                      </div>
                      <div>
                        <div className="font-semibold text-white">
                          {startupInfo.phone}
                        </div>
                        <div className="text-gray-400">Téléphone</div>
                      </div>
                    </div>

                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-gradient-to-br from-red-500 to-orange-500 rounded-xl flex items-center justify-center">
                        <Mail size={24} className="text-white" />
                      </div>
                      <div>
                        <div className="font-semibold text-white">
                          {startupInfo.email}
                        </div>
                        <div className="text-gray-400">Email</div>
                      </div>
                    </div>

                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-gradient-to-br from-red-500 to-orange-500 rounded-xl flex items-center justify-center">
                        <MapPin size={24} className="text-white" />
                      </div>
                      <div>
                        <div className="font-semibold text-white">
                          {startupInfo.address}
                        </div>
                        <div className="text-gray-400">Adresse</div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-gray-800/30 backdrop-blur-sm rounded-2xl p-8 border border-gray-700/50">
                  <h3 className="text-2xl font-bold text-white mb-6">
                    Planifions un Appel
                  </h3>
                  <form className="space-y-6">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2">
                          Prénom *
                        </label>
                        <input
                          type="text"
                          className="w-full px-4 py-3 bg-gray-700/50 border border-gray-600 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 text-white placeholder-gray-400"
                          placeholder="Votre prénom"
                          required
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2">
                          Nom *
                        </label>
                        <input
                          type="text"
                          className="w-full px-4 py-3 bg-gray-700/50 border border-gray-600 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 text-white placeholder-gray-400"
                          placeholder="Votre nom"
                          required
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-2">
                        Email *
                      </label>
                      <input
                        type="email"
                        className="w-full px-4 py-3 bg-gray-700/50 border border-gray-600 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 text-white placeholder-gray-400"
                        placeholder="votre@email.com"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-2">
                        Votre Projet *
                      </label>
                      <textarea
                        rows="6"
                        className="w-full px-4 py-3 bg-gray-700/50 border border-gray-600 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 text-white placeholder-gray-400 resize-none"
                        placeholder="Décrivez votre idée, vos objectifs et vos besoins..."
                        required
                      ></textarea>
                    </div>
                    <button
                      type="submit"
                      className="w-full bg-gradient-to-r from-red-500 to-orange-500 text-white py-4 rounded-lg font-semibold hover:shadow-lg transition-all duration-300"
                    >
                      Envoyer la Demande
                    </button>
                  </form>
                </div>
              </div>
            </div>
          </section>
        );

      default:
        return (
          <section
            id="accueil"
            className="min-h-screen flex items-center justify-center"
          >
            <div className="text-center">
              <h1 className="text-4xl font-bold text-white">
                Bienvenue chez {startupInfo.name}
              </h1>
              <p className="text-gray-300 mt-4">
                Utilisez la navigation pour explorer nos services
              </p>
            </div>
          </section>
        );
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-gray-800 text-white">
      {/* Header Dynamique */}
      <header className="bg-gray-900/80 backdrop-blur-md sticky top-0 z-50 border-b border-gray-700/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            {/* Logo Énergique */}
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-gradient-to-br from-red-500 to-orange-500 rounded-xl flex items-center justify-center shadow-lg">
                <Rocket size={24} className="text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-red-400 to-orange-400 bg-clip-text text-transparent">
                  {startupInfo.name}
                </h1>
                <p className="text-sm text-gray-400 hidden sm:block">
                  {startupInfo.tagline}
                </p>
              </div>
            </div>

            {/* Navigation Dynamique */}
            <nav className="hidden md:flex items-center space-x-8">
              {[
                { id: "accueil", label: "Accueil" },
                { id: "solutions", label: "Solutions" },
                { id: "process", label: "Process" },
                { id: "realisations", label: "Réalisations" },
                { id: "blog", label: "Blog" },
                { id: "contact", label: "Contact" },
              ].map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={`transition-colors duration-300 font-medium ${
                    activeSection === item.id
                      ? "text-orange-400"
                      : "text-gray-300 hover:text-white"
                  }`}
                >
                  {item.label}
                </button>
              ))}
              <button
                onClick={() => scrollToSection("contact")}
                className="bg-gradient-to-r from-red-500 to-orange-500 text-white px-6 py-2 rounded-full font-semibold hover:shadow-lg hover:scale-105 transition-all duration-300"
              >
                Démarrer un Projet
              </button>
            </nav>

            {/* Menu Mobile */}
            <button
              className="md:hidden text-gray-300"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {/* Menu Mobile Étendu */}
          {isMenuOpen && (
            <div className="md:hidden py-6 border-t border-gray-700">
              <div className="flex flex-col space-y-4">
                {[
                  { id: "accueil", label: "Accueil" },
                  { id: "solutions", label: "Solutions" },
                  { id: "process", label: "Process" },
                  { id: "realisations", label: "Réalisations" },
                  { id: "blog", label: "Blog" },
                  { id: "contact", label: "Contact" },
                ].map((item) => (
                  <button
                    key={item.id}
                    onClick={() => scrollToSection(item.id)}
                    className={`text-left text-lg font-medium py-2 transition-colors ${
                      activeSection === item.id
                        ? "text-orange-400"
                        : "text-gray-300 hover:text-white"
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
                <button
                  onClick={() => scrollToSection("contact")}
                  className="bg-gradient-to-r from-red-500 to-orange-500 text-white py-3 rounded-lg font-semibold mt-4"
                >
                  Démarrer un Projet
                </button>
              </div>
            </div>
          )}
        </div>
      </header>

      <main>{renderSection()}</main>

      {/* Footer Moderne */}
      <footer className="bg-gray-900 border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {/* Company */}
            <div className="md:col-span-2">
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-10 h-10 bg-gradient-to-br from-red-500 to-orange-500 rounded-lg flex items-center justify-center">
                  <Rocket size={20} className="text-white" />
                </div>
                <div>
                  <div className="text-xl font-bold text-white">
                    {startupInfo.name}
                  </div>
                  <div className="text-gray-400 text-sm">
                    {startupInfo.tagline}
                  </div>
                </div>
              </div>
              <p className="text-gray-400 mb-6 max-w-md">
                Nous aidons les entrepreneurs visionnaires à construire l'avenir
                digital, une startup à la fois.
              </p>
              <div className="flex space-x-4">
                <button className="text-gray-400 hover:text-white transition-colors">
                  <span className="text-lg">🐦</span>
                </button>
                <button className="text-gray-400 hover:text-white transition-colors">
                  <span className="text-lg">💼</span>
                </button>
                <button className="text-gray-400 hover:text-white transition-colors">
                  <span className="text-lg">📸</span>
                </button>
              </div>
            </div>

            {/* Links */}
            <div>
              <h3 className="font-semibold text-white mb-4">Navigation</h3>
              <ul className="space-y-2 text-gray-400">
                {[
                  "accueil",
                  "solutions",
                  "process",
                  "realisations",
                  "blog",
                  "contact",
                ].map((item) => (
                  <li key={item}>
                    <button
                      onClick={() => scrollToSection(item)}
                      className="hover:text-orange-400 transition-colors capitalize"
                    >
                      {item}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h3 className="font-semibold text-white mb-4">Contact</h3>
              <div className="space-y-3 text-gray-400">
                <div className="flex items-center space-x-2">
                  <Phone size={16} />
                  <span>{startupInfo.phone}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Mail size={16} />
                  <span>{startupInfo.email}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <MapPin size={16} />
                  <span>{startupInfo.address}</span>
                </div>
              </div>
            </div>
          </div>

          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>
              &copy; 2024 {startupInfo.name}. Propulsant l'innovation digitale.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default StartupBoostDemo;
