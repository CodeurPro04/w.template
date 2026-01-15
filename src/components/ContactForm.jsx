import { useState } from 'react';
import { Phone, Mail, MapPin, Send, MessageCircle } from 'lucide-react';
import { clientData } from '../data/clientData';

const ContactForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!formData.name || !formData.message) {
      alert('Veuillez remplir au moins votre nom et votre message');
      return;
    }

    // Créer le message WhatsApp
    const whatsappMessage = `*Nouveau message depuis le site*

📝 *Nom:* ${formData.name}
📧 *Email:* ${formData.email || 'Non renseigné'}
📱 *Téléphone:* ${formData.phone || 'Non renseigné'}

💬 *Message:*
${formData.message}`;

    // Ouvrir WhatsApp
    window.open(
      `https://wa.me/${clientData.contact.whatsapp}?text=${encodeURIComponent(whatsappMessage)}`,
      '_blank'
    );

    // Réinitialiser le formulaire
    setFormData({
      name: '',
      email: '',
      phone: '',
      message: '',
    });
  };

  return (
    <section className="py-24 bg-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* En-tête */}
        <div className="text-center mb-16">
          <div className="inline-block mb-4">
            <span className="bg-primary-500/10 text-primary-400 px-4 py-2 rounded-full text-sm font-semibold">
              Contact
            </span>
          </div>
          <h2 className="section-title">
            Parlons de Votre Projet
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-primary-500 to-secondary-500 mx-auto mt-6 mb-6"></div>
          <p className="section-subtitle">
            Notre équipe est prête à répondre à toutes vos questions
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Formulaire */}
          <div className="card">
            <h3 className="text-2xl font-bold text-white mb-6">
              Envoyez-nous un message
            </h3>
            
            <div className="space-y-6">
              {/* Nom */}
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-300 mb-2">
                  Votre nom <span className="text-red-400">*</span>
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  placeholder="Jean Dupont"
                  className="w-full px-4 py-3 bg-slate-700/50 border border-slate-600 rounded-xl text-white placeholder-gray-400 focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 focus:outline-none transition-all"
                />
              </div>

              {/* Email */}
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-2">
                  Votre email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="jean.dupont@email.com"
                  className="w-full px-4 py-3 bg-slate-700/50 border border-slate-600 rounded-xl text-white placeholder-gray-400 focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 focus:outline-none transition-all"
                />
              </div>

              {/* Téléphone */}
              <div>
                <label htmlFor="phone" className="block text-sm font-medium text-gray-300 mb-2">
                  Votre téléphone
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="+225 XX XX XX XX XX"
                  className="w-full px-4 py-3 bg-slate-700/50 border border-slate-600 rounded-xl text-white placeholder-gray-400 focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 focus:outline-none transition-all"
                />
              </div>

              {/* Message */}
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-300 mb-2">
                  Votre message <span className="text-red-400">*</span>
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  placeholder="Décrivez votre projet ou posez votre question..."
                  className="w-full px-4 py-3 bg-slate-700/50 border border-slate-600 rounded-xl text-white placeholder-gray-400 focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 focus:outline-none transition-all resize-none"
                />
              </div>

              {/* Bouton Submit */}
              <button
                onClick={handleSubmit}
                className="w-full btn-primary flex items-center justify-center space-x-2 text-lg py-4"
              >
                <Send size={20} />
                <span>Envoyer via WhatsApp</span>
              </button>

              <p className="text-xs text-gray-400 text-center">
                En cliquant, vous serez redirigé vers WhatsApp pour finaliser l'envoi
              </p>
            </div>
          </div>

          {/* Informations de contact */}
          <div className="space-y-6">
            {/* Carte Téléphone */}
            <div className="card group hover:scale-105">
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0">
                  <div className="w-14 h-14 bg-gradient-to-r from-primary-500 to-secondary-500 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Phone size={24} className="text-white" />
                  </div>
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-white mb-2">Téléphone</h3>
                  <a 
                    href={`tel:${clientData.contact.phone}`}
                    className="text-gray-300 hover:text-primary-400 transition-colors"
                  >
                    {clientData.contact.phone}
                  </a>
                  <p className="text-sm text-gray-400 mt-2">
                    {clientData.openingHours.weekdays}
                  </p>
                </div>
              </div>
            </div>

            {/* Carte Email */}
            <div className="card group hover:scale-105">
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0">
                  <div className="w-14 h-14 bg-gradient-to-r from-primary-500 to-secondary-500 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Mail size={24} className="text-white" />
                  </div>
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-white mb-2">Email</h3>
                  <a 
                    href={`mailto:${clientData.contact.email}`}
                    className="text-gray-300 hover:text-primary-400 transition-colors break-all"
                  >
                    {clientData.contact.email}
                  </a>
                  <p className="text-sm text-gray-400 mt-2">
                    Réponse sous 24h
                  </p>
                </div>
              </div>
            </div>

            {/* Carte Adresse */}
            <div className="card group hover:scale-105">
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0">
                  <div className="w-14 h-14 bg-gradient-to-r from-primary-500 to-secondary-500 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
                    <MapPin size={24} className="text-white" />
                  </div>
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-white mb-2">Adresse</h3>
                  <p className="text-gray-300">
                    {clientData.contact.address}
                  </p>
                  <button className="text-sm text-primary-400 hover:underline mt-2">
                    Voir sur la carte →
                  </button>
                </div>
              </div>
            </div>

            {/* WhatsApp Direct */}
            <div className="glass-effect rounded-2xl p-6 border-2 border-green-500/30">
              <div className="flex items-center space-x-3 mb-4">
                <MessageCircle size={28} className="text-green-400" />
                <h3 className="text-xl font-bold text-white">Chat Direct WhatsApp</h3>
              </div>
              <p className="text-gray-300 mb-4">
                Besoin d'une réponse rapide ? Contactez-nous directement sur WhatsApp !
              </p>
              <a
                href={`https://wa.me/${clientData.contact.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center space-x-2 bg-green-500 text-white px-6 py-3 rounded-full font-semibold hover:bg-green-600 hover:scale-105 transition-all"
              >
                <MessageCircle size={20} />
                <span>Ouvrir WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactForm;