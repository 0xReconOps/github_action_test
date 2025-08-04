import React from 'react';
import { benefits } from '../data';
import { CreditCard, Percent, Calendar, Network } from 'lucide-react';

const Benefits: React.FC = () => {
  // Map string icon names to imported components
  const iconMap = {
    'credit-card': CreditCard,
    'percent': Percent,
    'calendar': Calendar,
    'network': Network,
  };

  // Get icon component from map
  const getIcon = (iconName: string) => {
    const IconComponent = iconMap[iconName as keyof typeof iconMap];
    return IconComponent ? <IconComponent className="h-10 w-10 text-white" /> : null;
  };

  return (
    <section id="benefits" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">Avantages Membres</h2>
          <div className="w-20 h-1 bg-[#3A7CA5] mx-auto mb-6"></div>
          <p className="max-w-3xl mx-auto text-lg text-gray-600">
            Rejoindre notre communauté vous offre une multitude d'avantages exclusifs, 
            créant une expérience enrichissante tant sur le plan personnel que professionnel.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {benefits.map((benefit) => (
            <div 
              key={benefit.id} 
              className="bg-white overflow-hidden rounded-lg shadow-md group hover:shadow-lg transition-all duration-300"
            >
              <div className="bg-[#3A7CA5] p-4 flex justify-center group-hover:bg-[#2a5d7c] transition-colors">
                {getIcon(benefit.icon)}
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold mb-3 text-gray-800">{benefit.title}</h3>
                <p className="text-gray-600">{benefit.description}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 bg-white rounded-xl overflow-hidden shadow-md">
          <div className="grid md:grid-cols-2">
            <div className="p-8 md:p-12">
              <h3 className="text-2xl font-bold text-gray-800 mb-4">Témoignages de nos membres</h3>
              <div className="space-y-6">
                <div className="p-4 bg-gray-50 rounded-lg border-l-4 border-[#3A7CA5]">
                  <p className="italic text-gray-600 mb-2">
                    "Depuis que j'ai rejoint CCH, j'ai non seulement élargi mon réseau professionnel, 
                    mais j'ai aussi développé de véritables amitiés. Les événements sont toujours enrichissants!"
                  </p>
                  <p className="font-semibold text-right">— Kouadio M., membre depuis 2022</p>
                </div>
                <div className="p-4 bg-gray-50 rounded-lg border-l-4 border-[#F9A826]">
                  <p className="italic text-gray-600 mb-2">
                    "La carte de membre m'a permis de réaliser des économies substantielles chez les 
                    partenaires. J'apprécie particulièrement les formations qui m'ont aidé à progresser 
                    dans ma carrière."
                  </p>
                  <p className="font-semibold text-right">— Sarah L., membre depuis 2023</p>
                </div>
              </div>
            </div>
            <div className="flex flex-col justify-center items-center bg-[#3A7CA5] p-8 md:p-12 text-white">
              <h3 className="text-2xl font-bold mb-6 text-center">Devenez Membre Aujourd'hui</h3>
              <ul className="space-y-3 mb-8">
                <li className="flex items-center">
                  <svg className="h-5 w-5 mr-2 text-[#F9A826]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>Accès à tous les événements du CCH</span>
                </li>
                <li className="flex items-center">
                  <svg className="h-5 w-5 mr-2 text-[#F9A826]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>Réductions exclusives chez nos partenaires</span>
                </li>
                <li className="flex items-center">
                  <svg className="h-5 w-5 mr-2 text-[#F9A826]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>Ateliers et formations à tarifs préférentiels</span>
                </li>
                <li className="flex items-center">
                  <svg className="h-5 w-5 mr-2 text-[#F9A826]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>Carte de membre personnalisée</span>
                </li>
              </ul>
              <a 
                href="#contact" 
                className="bg-white text-[#3A7CA5] hover:bg-gray-100 font-medium px-8 py-3 rounded-full inline-block transition-colors"
              >
                Inscription Membre
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Benefits;