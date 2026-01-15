import React from 'react';
import { pricingPlans } from '../data/pricing';
import { Check, Star, Shield, Clock } from 'lucide-react';

const Pricing = () => {
  // Fonction pour ouvrir WhatsApp avec le message personnalisé selon l'offre
  const openWhatsApp = (plan) => {
    const phoneNumber = "2250700713501";
    
    let message = "";
    
    if (plan.id === "standard") {
      message = `Bonjour ! Je suis intéressé par le ${plan.name} à ${plan.price.toLocaleString()} ${plan.currency}. Pouvez-vous me donner plus d'informations et procéder à la commande ?`;
    } else if (plan.id === "personnalise") {
      message = `Bonjour ! Je suis intéressé par le ${plan.name}. J'aimerais discuter de mes besoins spécifiques et obtenir un devis personnalisé.`;
    }
    
    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;
    
    window.open(whatsappUrl, '_blank');
  };

  return (
    <section id="pricing" className="py-20 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Des <span className="text-transparent bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text">Packs Adaptés</span> à Votre Budget
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Choisissez la solution qui correspond le mieux à vos besoins. Qualité professionnelle garantie.
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {pricingPlans.map((plan) => (
            <div
              key={plan.id}
              className={`relative rounded-2xl p-8 transition-all duration-300 ${
                plan.popular
                  ? 'bg-white shadow-2xl border-2 border-purple-200 transform scale-105'
                  : 'bg-white shadow-xl border border-gray-200'
              }`}
            >
              {/* Popular Badge */}
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <div className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-6 py-2 rounded-full font-semibold text-sm flex items-center space-x-1">
                    <Star size={16} className="fill-current" />
                    <span>LE PLUS POPULAIRE</span>
                  </div>
                </div>
              )}

              {/* Plan Header */}
              <div className="text-center mb-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-2">{plan.name}</h3>
                <div className="mb-4">
                  {typeof plan.price === 'number' ? (
                    <>
                      <span className="text-4xl font-bold text-gray-900">
                        {plan.price.toLocaleString()} {plan.currency}
                      </span>
                      <span className="text-gray-600 ml-2">TTC</span>
                    </>
                  ) : (
                    <span className="text-3xl font-bold text-gray-900">{plan.price}</span>
                  )}
                </div>
                <p className="text-gray-600">{plan.description}</p>
              </div>

              {/* Features List */}
              <div className="space-y-4 mb-8">
                {plan.features.map((feature, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <Check
                      size={20}
                      className={`flex-shrink-0 mt-0.5 ${
                        plan.popular ? 'text-purple-600' : 'text-blue-600'
                      }`}
                    />
                    <span className="text-gray-700">{feature}</span>
                  </div>
                ))}
              </div>

              {/* CTA Button */}
              <button
                onClick={() => openWhatsApp(plan)}
                className={`w-full py-4 px-6 rounded-xl font-semibold text-lg transition-all duration-300 ${
                  plan.popular
                    ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white hover:shadow-2xl hover:scale-105'
                    : 'bg-gradient-to-r from-blue-600 to-blue-700 text-white hover:shadow-xl hover:scale-105'
                }`}
              >
                {plan.buttonText}
              </button>

              {/* Additional Info */}
              <div className="mt-6 text-center">
                <div className="flex justify-center items-center space-x-4 text-sm text-gray-500">
                  <div className="flex items-center space-x-1">
                    <Clock size={14} />
                    <span>Livraison 3-14 jours</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Shield size={14} />
                    <span>Garantie 30 jours</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Additional Info Section */}
        <div className="text-center mt-12">
          <div className="bg-white rounded-2xl shadow-lg p-8 max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Questions Fréquentes</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
              <div>
                <h4 className="font-semibold text-gray-900 mb-2">📦 Que comprend le pack à 70.000 FCFA ?</h4>
                <p className="text-gray-600 text-sm">Design template premium, pages personnalisées, formulaire de contact, optimisation SEO, design responsive et support.</p>
              </div>
              <div>
                <h4 className="font-semibold text-gray-900 mb-2">🚀 Délai de livraison ?</h4>
                <p className="text-gray-600 text-sm">3 à 14 jours ouvrables selon la complexité du projet et les révisions demandées.</p>
              </div>
              <div>
                <h4 className="font-semibold text-gray-900 mb-2">💳 Paiements acceptés ?</h4>
                <p className="text-gray-600 text-sm">Wave, Orange Money, Free Money, virement bancaire, espèce.</p>
              </div>
              <div>
                <h4 className="font-semibold text-gray-900 mb-2">🛠️ Support après livraison ?</h4>
                <p className="text-gray-600 text-sm">30 jours inclus pour le pack standard, 3 mois pour le pack personnalisé.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Pricing;