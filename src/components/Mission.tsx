import React from 'react';
import { values } from '../data';
import { HeartHandshake, Accessibility, Zap, Handshake } from 'lucide-react';

const Mission: React.FC = () => {
  // Map string icon names to imported components
  const iconMap = {
    'heart-handshake': HeartHandshake,
    'accessibility': Accessibility,
    'zap': Zap,
    'handshake': Handshake,
  };

  // Get icon component from map
  const getIcon = (iconName: string) => {
    const IconComponent = iconMap[iconName as keyof typeof iconMap];
    return IconComponent ? <IconComponent className="h-10 w-10 text-[#3A7CA5]" /> : null;
  };

  return (
    <section id="mission" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">Notre Mission</h2>
          <div className="w-20 h-1 bg-[#3A7CA5] mx-auto mb-6"></div>
          <p className="max-w-3xl mx-auto text-lg text-gray-600">
            Au Centre Communautaire Horizon, nous œuvrons pour créer un espace de développement personnel, 
            d'entraide et de partage. Notre objectif est de favoriser les liens sociaux, 
            proposer des activités enrichissantes et contribuer au bien-être collectif.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {values.map((value) => (
            <div 
              key={value.id} 
              className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow border-t-4 border-[#3A7CA5]"
            >
              <div className="mb-4">
                {getIcon(value.icon)}
              </div>
              <h3 className="text-xl font-semibold mb-3 text-gray-800">{value.title}</h3>
              <p className="text-gray-600">{value.description}</p>
            </div>
          ))}
        </div>

        <div className="mt-16 bg-gray-50 rounded-xl overflow-hidden">
          <div className="grid md:grid-cols-2">
            <div className="p-8 md:p-12 flex flex-col justify-center">
              <h3 className="text-2xl font-bold text-gray-800 mb-4">Notre vision pour l'avenir</h3>
              <p className="text-gray-600 mb-6">
                Nous aspirons à devenir un pilier central dans notre communauté, offrant un lieu où chacun peut 
                s'épanouir, apprendre et contribuer. Ensemble, nous construisons un avenir où la solidarité 
                et le partage sont des valeurs fondamentales.
              </p>
              <ul className="space-y-2 text-gray-600">
                <li className="flex items-start">
                  <span className="text-[#3A7CA5] font-bold mr-2">•</span>
                  <span>Promouvoir le développement personnel et collectif</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[#3A7CA5] font-bold mr-2">•</span>
                  <span>Offrir des formations et ateliers accessibles à tous</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[#3A7CA5] font-bold mr-2">•</span>
                  <span>Créer des opportunités de networking et d'entraide</span>
                </li>
                <li className="flex items-start">
                  <span className="text-[#3A7CA5] font-bold mr-2">•</span>
                  <span>Organiser des événements culturels et de loisirs</span>
                </li>
              </ul>
            </div>
            <div className="hidden md:block">
              <img 
                src="https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1" 
                alt="Collaboration communautaire" 
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Mission;