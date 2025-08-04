import React from 'react';
import { upcomingEvents } from '../data';
import { Calendar, MapPin, Clock } from 'lucide-react';

const Events: React.FC = () => {
  return (
    <section id="events" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">Actualités & Événements</h2>
          <div className="w-20 h-1 bg-[#3A7CA5] mx-auto mb-6"></div>
          <p className="max-w-3xl mx-auto text-lg text-gray-600">
            Découvrez nos prochains événements et restez informé des actualités de notre communauté.
            Rejoignez-nous pour des moments enrichissants et conviviaux.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {upcomingEvents.map((event) => (
            <div 
              key={event.id} 
              className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow"
            >
              <div className="h-48 bg-gray-200 relative">
                <img 
                  src={event.image} 
                  alt={event.title} 
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-0 right-0 bg-[#F9A826] text-white p-2 px-4 rounded-bl-lg font-medium">
                  {event.date}
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold mb-3 text-gray-800">{event.title}</h3>
                <div className="flex items-center text-gray-500 mb-2">
                  <Clock className="h-4 w-4 mr-2 text-[#3A7CA5]" />
                  <span>{event.time}</span>
                </div>
                <div className="flex items-center text-gray-500 mb-4">
                  <MapPin className="h-4 w-4 mr-2 text-[#3A7CA5]" />
                  <span>{event.location}</span>
                </div>
                <p className="text-gray-600 mb-4">{event.description}</p>
                <button className="bg-[#3A7CA5] hover:bg-[#2a5d7c] text-white py-2 px-4 rounded-md transition-colors inline-flex items-center">
                  <Calendar className="mr-2 h-4 w-4" />
                  S'inscrire
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-white rounded-xl overflow-hidden shadow-md p-8 md:p-12">
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-2xl font-bold text-gray-800 mb-6">Actualités Récentes</h3>
              <div className="space-y-6">
                <div className="border-l-4 border-[#3A7CA5] pl-4">
                  <h4 className="font-semibold text-lg mb-1">Nouvelle Salle Multimédia</h4>
                  <p className="text-gray-500 text-sm mb-2">12 mai 2025</p>
                  <p className="text-gray-600">
                    Notre centre vient de s'équiper d'une toute nouvelle salle multimédia pour 
                    accueillir des formations et ateliers numériques. Venez la découvrir!
                  </p>
                </div>
                <div className="border-l-4 border-[#3A7CA5] pl-4">
                  <h4 className="font-semibold text-lg mb-1">Partenariat avec Restaurant Saveurs du Monde</h4>
                  <p className="text-gray-500 text-sm mb-2">28 avril 2025</p>
                  <p className="text-gray-600">
                    Nous sommes ravis d'annoncer notre nouveau partenariat avec le restaurant 
                    Saveurs du Monde qui offrira 15% de réduction à tous nos membres.
                  </p>
                </div>
                <div className="border-l-4 border-[#3A7CA5] pl-4">
                  <h4 className="font-semibold text-lg mb-1">Succès de la Journée Portes Ouvertes</h4>
                  <p className="text-gray-500 text-sm mb-2">15 avril 2025</p>
                  <p className="text-gray-600">
                    Notre journée portes ouvertes a été un grand succès avec plus de 200 visiteurs. 
                    Merci à tous pour votre participation et votre enthousiasme!
                  </p>
                </div>
              </div>
            </div>
            <div className="bg-gray-50 p-6 rounded-lg">
              <h3 className="text-2xl font-bold text-gray-800 mb-6">Calendrier</h3>
              <div className="grid grid-cols-1 gap-4">
                <div className="flex items-start space-x-4">
                  <div className="bg-[#3A7CA5] text-white p-2 rounded-md text-center min-w-16">
                    <span className="block text-sm">JUIN</span>
                    <span className="block text-xl font-bold">15</span>
                  </div>
                  <div>
                    <h4 className="font-semibold">Atelier de développement personnel</h4>
                    <p className="text-gray-600 text-sm">14h00 - 17h00, Salle Principale</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="bg-[#3A7CA5] text-white p-2 rounded-md text-center min-w-16">
                    <span className="block text-sm">JUIN</span>
                    <span className="block text-xl font-bold">28</span>
                  </div>
                  <div>
                    <h4 className="font-semibold">Soirée d'intégration</h4>
                    <p className="text-gray-600 text-sm">19h00 - 22h00, Restaurant Le Palmier</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="bg-[#3A7CA5] text-white p-2 rounded-md text-center min-w-16">
                    <span className="block text-sm">JUIL</span>
                    <span className="block text-xl font-bold">10</span>
                  </div>
                  <div>
                    <h4 className="font-semibold">Formation informatique</h4>
                    <p className="text-gray-600 text-sm">10h00 - 12h00, Salle Numérique</p>
                  </div>
                </div>
              </div>
              <div className="mt-6 text-center">
                <a 
                  href="#" 
                  className="text-[#3A7CA5] hover:text-[#2a5d7c] font-medium inline-flex items-center"
                >
                  Voir tous les événements
                  <svg className="ml-1 h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Events;