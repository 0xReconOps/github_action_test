import React from 'react';
import { ArrowRight } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center pt-16">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.pexels.com/photos/7097470/pexels-photo-7097470.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1" 
          alt="Communauté" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#3A7CA5]/90 to-black/70"></div>
      </div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-2xl text-white">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6 animate-fade-in">
            Centre Communautaire Horizon
          </h1>
          <p className="text-xl md:text-2xl font-light mb-8 animate-fade-in-delayed">
            Construisons une communauté forte, unie et tournée vers l'avenir.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 animate-fade-in-delayed-more">
            <a 
              href="#contact" 
              className="bg-[#F9A826] hover:bg-[#e89010] text-white px-8 py-3 rounded-full font-medium inline-flex items-center justify-center transition-colors"
            >
              Devenir Membre
              <ArrowRight className="ml-2 h-5 w-5" />
            </a>
            <a 
              href="#mission" 
              className="bg-transparent border-2 border-white hover:bg-white/10 text-white px-8 py-3 rounded-full font-medium inline-flex items-center justify-center transition-colors"
            >
              Découvrir notre mission
            </a>
          </div>
        </div>
      </div>

      {/* Decorative Wave Shape */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 320" className="w-full">
          <path fill="#ffffff" fillOpacity="1" d="M0,224L48,213.3C96,203,192,181,288,181.3C384,181,480,203,576,224C672,245,768,267,864,261.3C960,256,1056,224,1152,197.3C1248,171,1344,149,1392,138.7L1440,128L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"></path>
        </svg>
      </div>
    </section>
  );
};

export default Hero;