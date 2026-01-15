import React, { useState } from 'react';
import { X, Smartphone, Monitor, ArrowRight } from 'lucide-react';
import PremiumBusinessDemo from './demos/PremiumBusinessDemo';
import EleganceProDemo from './demos/EleganceProDemo';
import ModernShopDemo from './demos/ModernShopDemo';
import StartupBoostDemo from './demos/StartupBoostDemo';

const DemoModal = ({ template, onClose }) => {
  const [view, setView] = useState('desktop');

  if (!template) return null;

  const renderDemo = () => {
    switch (template.id) {
      case 1:
        return <PremiumBusinessDemo />;
      case 2:
        return <EleganceProDemo />;
      case 3:
        return <ModernShopDemo />;
      case 4:
        return <StartupBoostDemo />;
      default:
        return <PremiumBusinessDemo />;
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
      <div className="bg-white rounded-2xl max-w-7xl w-full max-h-[95vh] overflow-hidden flex flex-col">
        {/* Header */}
        <div className="flex justify-between items-center p-6 border-b bg-white">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">{template.name}</h2>
            <p className="text-gray-600">{template.description}</p>
          </div>
          <div className="flex items-center space-x-4">
            {/* View Toggle */}
            <div className="flex bg-gray-100 rounded-lg p-1">
              <button
                onClick={() => setView('desktop')}
                className={`flex items-center space-x-2 px-4 py-2 rounded-md transition-colors ${
                  view === 'desktop' 
                    ? 'bg-white text-gray-900 shadow-sm' 
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                <Monitor size={18} />
                <span className="hidden sm:block">Desktop</span>
              </button>
              <button
                onClick={() => setView('mobile')}
                className={`flex items-center space-x-2 px-4 py-2 rounded-md transition-colors ${
                  view === 'mobile' 
                    ? 'bg-white text-gray-900 shadow-sm' 
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                <Smartphone size={18} />
                <span className="hidden sm:block">Mobile</span>
              </button>
            </div>
            
            <button
              onClick={onClose}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <X size={24} />
            </button>
          </div>
        </div>

        {/* Demo Content */}
        <div className="flex-1 overflow-auto bg-gray-50">
          <div className={`${view === 'mobile' ? 'max-w-sm mx-auto shadow-2xl' : 'w-full'}`}>
            {renderDemo()}
          </div>
        </div>

        {/* Action Bar */}
        <div className="border-t bg-white p-6">
          <div className="flex flex-col sm:flex-row justify-between items-center space-y-4 sm:space-y-0">
            <div className="text-center sm:text-left">
              <div className="text-2xl font-bold text-green-600">
                {template.price.toLocaleString()} FCFA
              </div>
              <div className="text-sm text-gray-600">Pack Standard - Prêt sous 3-14 jours</div>
            </div>
            
            <div className="flex flex-col sm:flex-row space-y-3 sm:space-y-0 sm:space-x-3">
              <a
                href={`https://wa.me/+2250700713501?text=Bonjour, je suis intéressé par le template ${template.name}`}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-gradient-to-r from-green-500 to-green-600 text-white px-6 py-3 rounded-lg font-semibold hover:shadow-lg transition-all flex items-center justify-center space-x-2"
              >
                <span>Commander ce Template</span>
                <ArrowRight size={18} />
              </a>
              
              <button 
                onClick={onClose}
                className="border-2 border-gray-300 text-gray-700 px-6 py-3 rounded-lg font-semibold hover:border-blue-600 hover:text-blue-600 transition-all"
              >
                Voir d'autres Templates
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DemoModal;