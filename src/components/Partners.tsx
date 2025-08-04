import React from 'react';
import { partners } from '../data';
import { Building } from 'lucide-react';

const Partners: React.FC = () => {
  return (
    <section id="partners" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">Nos Partenaires</h2>
          <div className="w-20 h-1 bg-[#3A7CA5] mx-auto mb-6"></div>
          <p className="max-w-3xl mx-auto text-lg text-gray-600">
            Nous collaborons avec des entreprises locales pour offrir des avantages 
            exclusifs à nos membres tout en soutenant l'économie de notre communauté.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {partners.map((partner) => (
            <div 
              key={partner.id} 
              className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow"
            >
              <div className="h-48 bg-gray-200 relative">
                <img 
                  src={partner.logo} 
                  alt={partner.name} 
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end">
                  <h3 className="text-white font-semibold text-xl p-4">{partner.name}</h3>
                </div>
              </div>
              <div className="p-6">
                <p className="text-gray-600">{partner.description}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-[#3A7CA5] rounded-xl overflow-hidden shadow-lg">
          <div className="grid md:grid-cols-2">
            <div className="p-8 md:p-12 text-white">
              <h3 className="text-2xl font-bold mb-4">Devenez Partenaire</h3>
              <p className="mb-6">
                Rejoignez notre réseau de partenaires et bénéficiez d'une visibilité accrue auprès 
                de notre communauté grandissante. Ensemble, créons des opportunités mutuellement bénéfiques.
              </p>
              <ul className="space-y-3 mb-8">
                <li className="flex items-start">
                  <svg className="h-5 w-5 mr-2 mt-1 text-[#F9A826]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>Promotion régulière de votre entreprise auprès de nos membres</span>
                </li>
                <li className="flex items-start">
                  <svg className="h-5 w-5 mr-2 mt-1 text-[#F9A826]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>Présence sur notre site web et nos communications</span>
                </li>
                <li className="flex items-start">
                  <svg className="h-5 w-5 mr-2 mt-1 text-[#F9A826]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>Opportunités de participation à nos événements</span>
                </li>
                <li className="flex items-start">
                  <svg className="h-5 w-5 mr-2 mt-1 text-[#F9A826]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>Réseau de clients fidèles et engagés</span>
                </li>
              </ul>
              <button className="bg-[#F9A826] hover:bg-[#e89010] text-white font-medium px-8 py-3 rounded-full inline-flex items-center transition-colors">
                <Building className="mr-2 h-5 w-5" />
                Proposer un Partenariat
              </button>
            </div>
            <div className="hidden md:block">
              <img 
                src="https://images.pexels.com/photos/3183197/pexels-photo-3183197.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1" 
                alt="Partenariat commercial" 
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Partners;