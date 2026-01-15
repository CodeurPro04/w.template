import { useState } from 'react';
import Hero from '../components/Hero';
import Features from '../components/Features';
import Pricing from '../components/Pricing';
import ContactForm from '../components/ContactForm';
import { clientData } from '../data/clientData';
import { Star, ChevronLeft, ChevronRight } from 'lucide-react';

const HomePage = () => {
  const [selectedCategory, setSelectedCategory] = useState('Tous');

  // Extraction des catégories uniques
  const categories = ['Tous', ...new Set(clientData.gallery.map(item => item.category))];
  
  // Filtrage de la galerie
  const filteredGallery = selectedCategory === 'Tous'
    ? clientData.gallery
    : clientData.gallery.filter(item => item.category === selectedCategory);

  return (
    <div>
      <Hero />
      <Features />
      
      {/* Section Galerie */}
      <section className="py-24 bg-slate-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-block mb-4">
              <span className="bg-secondary-500/10 text-secondary-400 px-4 py-2 rounded-full text-sm font-semibold">
                Portfolio
              </span>
            </div>
            <h2 className="section-title">Notre Galerie</h2>
            <div className="w-24 h-1 bg-gradient-to-r from-primary-500 to-secondary-500 mx-auto mt-6 mb-6"></div>
            <p className="section-subtitle">
              Découvrez nos réalisations et produits phares
            </p>
          </div>

          {/* Filtres de catégories */}
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-2 rounded-full font-semibold transition-all ${
                  selectedCategory === category
                    ? 'bg-gradient-to-r from-primary-500 to-secondary-500 text-white scale-105'
                    : 'bg-slate-800 text-gray-300 hover:bg-slate-700'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Grille de galerie */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredGallery.map((item, index) => (
              <div
                key={item.id}
                className="group relative overflow-hidden rounded-2xl aspect-square cursor-pointer"
                style={{
                  animationDelay: `${index * 100}ms`,
                }}
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                
                {/* Overlay avec informations */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                  <span className="inline-block bg-gradient-to-r from-primary-500 to-secondary-500 text-white px-3 py-1 rounded-full text-xs font-semibold mb-3 w-fit">
                    {item.category}
                  </span>
                  <h3 className="text-white text-xl font-bold mb-2">{item.title}</h3>
                  <p className="text-gray-300 text-sm">{item.description}</p>
                </div>
              </div>
            ))}
          </div>

          {/* CTA Galerie */}
          <div className="mt-12 text-center">
            <a
              href={`https://wa.me/${clientData.contact.whatsapp}?text=Bonjour, je voudrais en savoir plus sur vos produits`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary inline-flex items-center"
            >
              Voir Plus de Produits
              <ChevronRight className="ml-2" size={20} />
            </a>
          </div>
        </div>
      </section>

      {/* Section Témoignages */}
      {clientData.testimonials && clientData.testimonials.length > 0 && (
        <section className="py-24 bg-slate-900">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <div className="inline-block mb-4">
                <span className="bg-primary-500/10 text-primary-400 px-4 py-2 rounded-full text-sm font-semibold">
                  Témoignages
                </span>
              </div>
              <h2 className="section-title">Ce Que Disent Nos Clients</h2>
              <div className="w-24 h-1 bg-gradient-to-r from-primary-500 to-secondary-500 mx-auto mt-6 mb-6"></div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {clientData.testimonials.map((testimonial, index) => (
                <div key={index} className="card group hover:scale-105">
                  {/* Étoiles */}
                  <div className="flex space-x-1 mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} size={18} className="text-yellow-400" fill="currentColor" />
                    ))}
                  </div>

                  {/* Contenu */}
                  <p className="text-gray-300 mb-6 leading-relaxed italic">
                    "{testimonial.content}"
                  </p>

                  {/* Auteur */}
                  <div className="flex items-center space-x-3">
                    <img
                      src={testimonial.avatar}
                      alt={testimonial.name}
                      className="w-12 h-12 rounded-full ring-2 ring-primary-500/50"
                    />
                    <div>
                      <h4 className="text-white font-semibold">{testimonial.name}</h4>
                      <p className="text-gray-400 text-sm">{testimonial.role}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      <Pricing />
      <ContactForm />
    </div>
  );
};

export default HomePage;