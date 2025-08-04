import React, { useState, useEffect } from 'react';
import { Menu, X, Users, Home, BookOpen, Gift, Building, Calendar, MessageSquare } from 'lucide-react';

const Navbar: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <header className={`fixed w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-white shadow-md py-2' : 'bg-transparent py-4'}`}>
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center">
          <a href="#home" className="flex items-center">
            <Users className="h-8 w-8 text-[#3A7CA5]" />
            <span className="ml-2 font-bold text-xl text-[#3A7CA5]">CCH</span>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8">
            <a href="#home" className="flex items-center text-gray-700 hover:text-[#3A7CA5] transition-colors">
              <Home className="h-4 w-4 mr-1" />
              <span>Accueil</span>
            </a>
            <a href="#mission" className="flex items-center text-gray-700 hover:text-[#3A7CA5] transition-colors">
              <BookOpen className="h-4 w-4 mr-1" />
              <span>Notre Mission</span>
            </a>
            <a href="#benefits" className="flex items-center text-gray-700 hover:text-[#3A7CA5] transition-colors">
              <Gift className="h-4 w-4 mr-1" />
              <span>Avantages</span>
            </a>
            <a href="#partners" className="flex items-center text-gray-700 hover:text-[#3A7CA5] transition-colors">
              <Building className="h-4 w-4 mr-1" />
              <span>Partenaires</span>
            </a>
            <a href="#events" className="flex items-center text-gray-700 hover:text-[#3A7CA5] transition-colors">
              <Calendar className="h-4 w-4 mr-1" />
              <span>Événements</span>
            </a>
            <a href="#contact" className="flex items-center text-gray-700 hover:text-[#3A7CA5] transition-colors">
              <MessageSquare className="h-4 w-4 mr-1" />
              <span>Contact</span>
            </a>
          </nav>

          <button className="hidden md:block bg-[#3A7CA5] hover:bg-[#2a5d7c] text-white px-6 py-2 rounded-full transition-colors">
            Devenir Membre
          </button>

          {/* Mobile Menu Button */}
          <button 
            className="md:hidden text-gray-700 focus:outline-none" 
            onClick={toggleMenu}
          >
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden mt-4 pb-4">
            <nav className="flex flex-col space-y-4">
              <a 
                href="#home" 
                className="flex items-center text-gray-700 hover:text-[#3A7CA5] transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                <Home className="h-4 w-4 mr-2" />
                <span>Accueil</span>
              </a>
              <a 
                href="#mission" 
                className="flex items-center text-gray-700 hover:text-[#3A7CA5] transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                <BookOpen className="h-4 w-4 mr-2" />
                <span>Notre Mission</span>
              </a>
              <a 
                href="#benefits" 
                className="flex items-center text-gray-700 hover:text-[#3A7CA5] transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                <Gift className="h-4 w-4 mr-2" />
                <span>Avantages</span>
              </a>
              <a 
                href="#partners" 
                className="flex items-center text-gray-700 hover:text-[#3A7CA5] transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                <Building className="h-4 w-4 mr-2" />
                <span>Partenaires</span>
              </a>
              <a 
                href="#events" 
                className="flex items-center text-gray-700 hover:text-[#3A7CA5] transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                <Calendar className="h-4 w-4 mr-2" />
                <span>Événements</span>
              </a>
              <a 
                href="#contact" 
                className="flex items-center text-gray-700 hover:text-[#3A7CA5] transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                <MessageSquare className="h-4 w-4 mr-2" />
                <span>Contact</span>
              </a>
              <button 
                className="bg-[#3A7CA5] hover:bg-[#2a5d7c] text-white w-full py-2 rounded-full transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                Devenir Membre
              </button>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Navbar;