import React, { useState } from 'react';
import { templates } from '../data/templates';
import { Eye, Check, ArrowRight } from 'lucide-react';
import DemoModal from './DemoModal';

const TemplateShowcase = () => {
  const [selectedTemplate, setSelectedTemplate] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState('Tous');

  const categories = ['Tous', ...new Set(templates.map(template => template.category))];

  const filteredTemplates = selectedCategory === 'Tous' 
    ? templates 
    : templates.filter(template => template.category === selectedCategory);

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Choisissez Votre <span className="text-transparent bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text">Template Préféré</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Tous nos templates sont responsives, modernes et optimisés pour convertir vos visiteurs en clients.
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map(category => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-6 py-3 rounded-full font-semibold transition-all duration-300 ${
                selectedCategory === category
                  ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Templates Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-2 gap-8 mb-16">
          {filteredTemplates.map(template => (
            <div key={template.id} className="bg-white rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 overflow-hidden group">
              {/* Template Image */}
              <div className="relative overflow-hidden bg-gray-100 h-80">
                <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-blue-50 to-purple-50">
                  <div className="text-center">
                    <div className="w-20 h-20 bg-gradient-to-br from-blue-600 to-purple-600 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                      <span className="text-white font-bold text-2xl">
                        {template.name.charAt(0)}
                      </span>
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900">{template.name}</h3>
                    <p className="text-gray-600 mt-2">{template.category}</p>
                  </div>
                </div>
                
                {/* Hover Overlay */}
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center space-x-4">
                  <button
                    onClick={() => setSelectedTemplate(template)}
                    className="bg-white text-gray-900 px-6 py-3 rounded-lg font-semibold flex items-center space-x-2 hover:scale-105 transition-transform"
                  >
                    <Eye size={20} />
                    <span>Voir la Démo</span>
                  </button>
                </div>
              </div>

              {/* Template Info */}
              <div className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-xl font-bold text-gray-900">{template.name}</h3>
                    <p className="text-gray-600 mt-1">{template.description}</p>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-bold text-green-600">{template.price.toLocaleString()} FCFA</div>
                    <div className="text-sm text-gray-500">TTC</div>
                  </div>
                </div>

                {/* Features */}
                <div className="mb-6">
                  <h4 className="font-semibold text-gray-900 mb-3">Ce qui est inclus :</h4>
                  <div className="grid grid-cols-2 gap-2">
                    {template.features.slice(0, 4).map((feature, index) => (
                      <div key={index} className="flex items-center space-x-2">
                        <Check size={16} className="text-green-500 flex-shrink-0" />
                        <span className="text-sm text-gray-700">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Color Palette */}
                <div className="mb-6">
                  <h4 className="font-semibold text-gray-900 mb-2">Palette de couleurs :</h4>
                  <div className="flex space-x-2">
                    {template.colors.map((color, index) => (
                      <div
                        key={index}
                        className="w-8 h-8 rounded-full border-2 border-white shadow-md"
                        style={{ backgroundColor: color }}
                      />
                    ))}
                  </div>
                </div>

                {/* CTA Buttons */}
                <div className="flex space-x-3">
                  <button
                    onClick={() => setSelectedTemplate(template)}
                    className="flex-1 bg-gray-100 text-gray-700 py-3 rounded-lg font-semibold hover:bg-gray-200 transition-colors flex items-center justify-center space-x-2"
                  >
                    <Eye size={18} />
                    <span>Voir Démo</span>
                  </button>
                  <a
                    href={`https://wa.me/2250700713501?text=Bonjour, je suis intéressé par le template ${template.name}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 rounded-lg font-semibold hover:shadow-lg transition-all flex items-center justify-center space-x-2"
                  >
                    <span>Commander</span>
                    <ArrowRight size={18} />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Demo Modal */}
        {selectedTemplate && (
          <DemoModal 
            template={selectedTemplate} 
            onClose={() => setSelectedTemplate(null)} 
          />
        )}
      </div>
    </section>
  );
};

export default TemplateShowcase;