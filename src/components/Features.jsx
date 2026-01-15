import { Award, Truck, Headphones, Tag, Star, Zap } from 'lucide-react';
import { clientData } from '../data/clientData';

const iconMap = {
  award: Award,
  truck: Truck,
  headphones: Headphones,
  tag: Tag,
  star: Star,
  zap: Zap,
};

const Features = () => {
  return (
    <section id="services" className="py-24 bg-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* En-tête de section */}
        <div className="text-center mb-16">
          <div className="inline-block mb-4">
            <span className="bg-primary-500/10 text-primary-400 px-4 py-2 rounded-full text-sm font-semibold">
              Nos Services
            </span>
          </div>
          <h2 className="section-title">
            Ce Qui Nous Distingue
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-primary-500 to-secondary-500 mx-auto mt-6 mb-6"></div>
          <p className="section-subtitle">
            Découvrez pourquoi plus de 500 clients nous font confiance pour leurs besoins
          </p>
        </div>

        {/* Grille de fonctionnalités */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {clientData.features.map((feature, index) => {
            const Icon = iconMap[feature.icon] || Star;
            
            return (
              <div
                key={index}
                className="group card hover:scale-105 hover:shadow-2xl hover:shadow-primary-500/20"
                style={{
                  animationDelay: `${index * 100}ms`,
                }}
              >
                {/* Icône */}
                <div className="relative mb-6">
                  <div className="absolute inset-0 bg-gradient-to-r from-primary-500 to-secondary-500 rounded-xl blur-xl opacity-50 group-hover:opacity-75 transition-opacity"></div>
                  <div className="relative w-16 h-16 bg-gradient-to-r from-primary-500 to-secondary-500 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Icon size={32} className="text-white" />
                  </div>
                </div>

                {/* Contenu */}
                <h3 className="text-xl font-bold text-white mb-3 group-hover:text-primary-400 transition-colors">
                  {feature.title}
                </h3>
                <p className="text-gray-400 leading-relaxed">
                  {feature.description}
                </p>

                {/* Indicateur hover */}
                <div className="mt-4 flex items-center text-primary-400 opacity-0 group-hover:opacity-100 transition-opacity">
                  <span className="text-sm font-semibold">En savoir plus</span>
                  <svg className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </div>
            );
          })}
        </div>

        {/* Section avantages supplémentaires */}
        <div className="mt-20 glass-effect rounded-3xl p-8 md:p-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-4xl mb-3">🏆</div>
              <h4 className="text-lg font-semibold text-white mb-2">Qualité Certifiée</h4>
              <p className="text-gray-400 text-sm">Tous nos produits sont contrôlés et certifiés</p>
            </div>
            <div>
              <div className="text-4xl mb-3">⚡</div>
              <h4 className="text-lg font-semibold text-white mb-2">Livraison Express</h4>
              <p className="text-gray-400 text-sm">Recevez vos commandes en 24-48h chrono</p>
            </div>
            <div>
              <div className="text-4xl mb-3">💯</div>
              <h4 className="text-lg font-semibold text-white mb-2">Satisfaction Garantie</h4>
              <p className="text-gray-400 text-sm">Remboursement si vous n'êtes pas satisfait</p>
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="mt-16 text-center">
          <a
            href={`https://wa.me/${clientData.contact.whatsapp}`}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary inline-flex items-center text-lg px-10 py-4"
          >
            Découvrir Tous Nos Services
            <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
};

export default Features;