import React from 'react';
import { Facebook, Instagram, Mail, MapPin, Phone, Users } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-[#2a5d7c] text-white pt-12 pb-6">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Logo and Description */}
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center mb-4">
              <Users className="h-8 w-8" />
              <span className="ml-2 font-bold text-xl">CCH</span>
            </div>
            <p className="text-gray-300 mb-4">
              Centre Communautaire Horizon - Construisons une communauté forte, unie et tournée vers l'avenir.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-white hover:text-[#F9A826] transition-colors">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="text-white hover:text-[#F9A826] transition-colors">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="text-white hover:text-[#F9A826] transition-colors">
                <Mail className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="col-span-1">
            <h3 className="font-semibold text-lg mb-4">Navigation</h3>
            <ul className="space-y-2">
              <li><a href="#home" className="text-gray-300 hover:text-white transition-colors">Accueil</a></li>
              <li><a href="#mission" className="text-gray-300 hover:text-white transition-colors">Notre Mission</a></li>
              <li><a href="#benefits" className="text-gray-300 hover:text-white transition-colors">Avantages Membres</a></li>
              <li><a href="#partners" className="text-gray-300 hover:text-white transition-colors">Partenaires</a></li>
              <li><a href="#events" className="text-gray-300 hover:text-white transition-colors">Événements</a></li>
              <li><a href="#contact" className="text-gray-300 hover:text-white transition-colors">Contact</a></li>
            </ul>
          </div>

          {/* Contact Information */}
          <div className="col-span-1">
            <h3 className="font-semibold text-lg mb-4">Contact</h3>
            <ul className="space-y-3">
              <li className="flex items-start">
                <MapPin className="h-5 w-5 mr-2 mt-0.5 text-[#F9A826]" />
                <span className="text-gray-300">Cotonou, Bénin</span>
              </li>
              <li className="flex items-center">
                <Phone className="h-5 w-5 mr-2 text-[#F9A826]" />
                <span className="text-gray-300">+229 01 43 22 54 31</span>
              </li>
              <li className="flex items-center">
                <Mail className="h-5 w-5 mr-2 text-[#F9A826]" />
                <span className="text-gray-300">contact@cch-community.org</span>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className="col-span-1">
            <h3 className="font-semibold text-lg mb-4">Newsletter</h3>
            <p className="text-gray-300 mb-4">Inscrivez-vous pour recevoir nos actualités et événements à venir.</p>
            <form className="flex flex-col space-y-2">
              <input 
                type="email" 
                placeholder="Votre email" 
                className="px-4 py-2 rounded-md bg-[#3A7CA5] text-white placeholder-gray-300 border border-[#5596bd] focus:outline-none focus:ring-2 focus:ring-[#F9A826]"
              />
              <button type="submit" className="bg-[#F9A826] hover:bg-[#e89010] text-white py-2 rounded-md transition-colors">
                S'inscrire
              </button>
            </form>
          </div>
        </div>

        <hr className="border-[#5596bd] my-8" />

        <div className="text-center text-gray-300 text-sm">
          <p>&copy; {new Date().getFullYear()} Centre Communautaire Horizon. Tous droits réservés.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;