import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Star, Shield, Zap } from 'lucide-react';

const Hero = () => {
  return (
    <section className="pt-32 pb-20 bg-gradient-to-br from-blue-50 to-purple-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <div className="flex justify-center items-center space-x-4 mb-6">
            <div className="flex items-center space-x-1 bg-blue-100 text-blue-800 px-4 py-2 rounded-full">
              <Star size={16} className="fill-current" />
              <span className="text-sm font-semibold">Solution N°1 pour les Commerçants</span>
            </div>
          </div>
          
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
            Votre <span className="text-transparent bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text">Site Web Pro</span>
            <br />
            à partir de <span className="text-transparent bg-gradient-to-r from-green-600 to-green-500 bg-clip-text">70.000 FCFA</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-gray-600 mb-8 max-w-3xl mx-auto">
            Des templates premium adaptés à votre commerce. 
            <span className="font-semibold text-gray-900"> Voir la démo avant d'acheter !</span>
          </p>

          <div className="flex flex-col sm:flex-row justify-center items-center space-y-4 sm:space-y-0 sm:space-x-6 mb-12">
            <Link 
              to="/templates" 
              className="group bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-4 rounded-xl font-semibold text-lg hover:shadow-xl transition-all duration-300 flex items-center space-x-2"
            >
              <span>Voir les Templates</span>
              <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </Link>
            
            <a 
              href="https://wa.me/2250700713501" 
              target="_blank" 
              rel="noopener noreferrer"
              className="border-2 border-gray-300 text-gray-700 px-8 py-4 rounded-xl font-semibold text-lg hover:border-blue-600 hover:text-blue-600 transition-all duration-300"
            >
              Discuter sur WhatsApp
            </a>
          </div>

          {/* Features Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Zap size={32} className="text-blue-600" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Livraison Rapide</h3>
              <p className="text-gray-600">Site prêt en 3-14 jours</p>
            </div>
            
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-purple-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Shield size={32} className="text-purple-600" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">100% Sécurisé</h3>
              <p className="text-gray-600">SSL et hébergement</p>
            </div>
            
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-green-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Star size={32} className="text-green-600" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Premium Quality</h3>
              <p className="text-gray-600">Design professionnel garanti</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;