import { Award, Users, Target, TrendingUp, CheckCircle, Zap } from 'lucide-react';
import { clientData } from '../data/clientData';

const AboutPage = () => {
  const values = [
    {
      icon: Award,
      title: 'Excellence',
      description: 'Nous visons l\'excellence dans chaque aspect de notre travail et service client.'
    },
    {
      icon: Users,
      title: 'Orientation Client',
      description: 'Nos clients sont au cœur de tout ce que nous faisons. Leur satisfaction est notre priorité.'
    },
    {
      icon: Target,
      title: 'Innovation',
      description: 'Nous innovons constamment pour offrir les meilleures solutions à nos clients.'
    },
    {
      icon: TrendingUp,
      title: 'Croissance',
      description: 'Nous grandissons avec nos clients en établissant des partenariats durables.'
    },
  ];

  const milestones = [
    { year: '2020', event: 'Création de l\'entreprise', description: 'Lancement avec une vision claire' },
    { year: '2021', event: '100+ Clients', description: 'Première centaine de clients satisfaits' },
    { year: '2023', event: 'Expansion', description: 'Ouverture de nouveaux services' },
    { year: '2025', event: '500+ Clients', description: 'Une communauté fidèle et grandissante' },
  ];

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative py-24 overflow-hidden bg-slate-950">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-br from-primary-900/20 via-slate-900 to-secondary-900/20"></div>
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary-500/5 rounded-full blur-3xl"></div>
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-secondary-500/5 rounded-full blur-3xl"></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-block mb-4">
              <span className="bg-primary-500/10 text-primary-400 px-4 py-2 rounded-full text-sm font-semibold">
                Notre Histoire
              </span>
            </div>
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
              {clientData.about.title}
            </h1>
            <div className="w-24 h-1 bg-gradient-to-r from-primary-500 to-secondary-500 mx-auto mb-8"></div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              {clientData.about.content.map((paragraph, index) => (
                <p key={index} className="text-gray-300 text-lg leading-relaxed">
                  {paragraph}
                </p>
              ))}

              <div className="grid grid-cols-2 gap-6 pt-6">
                {clientData.stats.map((stat, index) => (
                  <div key={index} className="text-center glass-effect rounded-xl p-6">
                    <div className="text-4xl font-bold gradient-text mb-2">
                      {stat.number}
                    </div>
                    <div className="text-gray-400 text-sm">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative">
              <div className="aspect-square rounded-2xl overflow-hidden">
                <img
                  src={clientData.about.image}
                  alt="Notre équipe"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent"></div>
              </div>
              
              {/* Badge flottant */}
              <div className="absolute -bottom-6 -right-6 glass-effect rounded-2xl p-6 border-2 border-primary-500/30">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-gradient-to-r from-primary-500 to-secondary-500 rounded-xl flex items-center justify-center">
                    <Award size={24} className="text-white" />
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-white">5+</div>
                    <div className="text-gray-400 text-sm">Années</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section Valeurs */}
      <section className="py-24 bg-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="section-title">Nos Valeurs</h2>
            <div className="w-24 h-1 bg-gradient-to-r from-primary-500 to-secondary-500 mx-auto mt-6 mb-6"></div>
            <p className="section-subtitle">
              Les principes qui guident notre entreprise au quotidien
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div
                key={index}
                className="card group hover:scale-105 text-center"
              >
                <div className="relative mb-6 inline-block">
                  <div className="absolute inset-0 bg-gradient-to-r from-primary-500 to-secondary-500 rounded-xl blur-xl opacity-50 group-hover:opacity-75 transition-opacity"></div>
                  <div className="relative w-16 h-16 bg-gradient-to-r from-primary-500 to-secondary-500 rounded-xl flex items-center justify-center mx-auto">
                    <value.icon size={32} className="text-white" />
                  </div>
                </div>
                <h3 className="text-xl font-bold text-white mb-3">{value.title}</h3>
                <p className="text-gray-400">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section Timeline */}
      <section className="py-24 bg-slate-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="section-title">Notre Parcours</h2>
            <div className="w-24 h-1 bg-gradient-to-r from-primary-500 to-secondary-500 mx-auto mt-6 mb-6"></div>
            <p className="section-subtitle">
              Les étapes clés de notre développement
            </p>
          </div>

          <div className="relative">
            {/* Ligne verticale */}
            <div className="absolute left-1/2 transform -translate-x-1/2 w-0.5 h-full bg-gradient-to-b from-primary-500 via-secondary-500 to-primary-500 hidden lg:block"></div>

            <div className="space-y-12">
              {milestones.map((milestone, index) => (
                <div
                  key={index}
                  className={`flex flex-col lg:flex-row items-center gap-8 ${
                    index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'
                  }`}
                >
                  {/* Contenu */}
                  <div className="w-full lg:w-5/12">
                    <div className="card hover:scale-105">
                      <div className="flex items-center space-x-4 mb-4">
                        <div className="w-12 h-12 bg-gradient-to-r from-primary-500 to-secondary-500 rounded-full flex items-center justify-center text-white font-bold">
                          {milestone.year}
                        </div>
                        <h3 className="text-xl font-bold text-white">{milestone.event}</h3>
                      </div>
                      <p className="text-gray-400">{milestone.description}</p>
                    </div>
                  </div>

                  {/* Point central */}
                  <div className="hidden lg:block w-2/12 flex justify-center">
                    <div className="w-4 h-4 bg-gradient-to-r from-primary-500 to-secondary-500 rounded-full ring-4 ring-slate-950"></div>
                  </div>

                  {/* Espace vide pour l'alternance */}
                  <div className="hidden lg:block w-5/12"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Section Engagement */}
      <section className="py-24 bg-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="glass-effect rounded-3xl p-12 text-center">
            <div className="max-w-3xl mx-auto">
              <Zap size={48} className="text-primary-400 mx-auto mb-6" />
              <h2 className="text-4xl font-bold text-white mb-6">
                Notre Engagement envers Vous
              </h2>
              <p className="text-xl text-gray-300 mb-8 leading-relaxed">
                Nous nous engageons à fournir des produits et services de la plus haute qualité, 
                tout en maintenant une relation de confiance et de transparence avec chaque client.
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
                <div className="text-center">
                  <CheckCircle size={32} className="text-green-400 mx-auto mb-3" />
                  <h4 className="text-white font-semibold mb-2">Qualité Garantie</h4>
                  <p className="text-gray-400 text-sm">100% de satisfaction</p>
                </div>
                <div className="text-center">
                  <CheckCircle size={32} className="text-green-400 mx-auto mb-3" />
                  <h4 className="text-white font-semibold mb-2">Support Dédié</h4>
                  <p className="text-gray-400 text-sm">Équipe réactive 24/7</p>
                </div>
                <div className="text-center">
                  <CheckCircle size={32} className="text-green-400 mx-auto mb-3" />
                  <h4 className="text-white font-semibold mb-2">Innovation Continue</h4>
                  <p className="text-gray-400 text-sm">Toujours à la pointe</p>
                </div>
              </div>

              <a
                href={`https://wa.me/${clientData.contact.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary mt-12 inline-flex items-center text-lg px-10 py-4"
              >
                Rejoignez-Nous
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;