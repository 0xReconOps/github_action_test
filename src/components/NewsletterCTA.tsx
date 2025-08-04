import React, { useState } from 'react';
import { Mail } from 'lucide-react';

const NewsletterCTA: React.FC = () => {
  const [email, setEmail] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real implementation, this would send the email to a server
    console.log('Newsletter signup:', email);
    setIsSubmitted(true);
    setEmail('');
    
    // Reset the success message after 5 seconds
    setTimeout(() => {
      setIsSubmitted(false);
    }, 5000);
  };

  return (
    <section className="py-16 bg-gradient-to-r from-[#3A7CA5] to-[#2a5d7c]">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center text-white">
          <Mail className="h-12 w-12 mx-auto mb-4 text-[#F9A826]" />
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Restez Informé</h2>
          <p className="text-lg mb-8 opacity-90">
            Inscrivez-vous à notre newsletter pour recevoir les dernières actualités, 
            événements et opportunités du Centre Communautaire Horizon.
          </p>
          
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <input 
              type="email"
              placeholder="Votre adresse email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="flex-grow px-4 py-3 rounded-md bg-white/10 border border-white/30 text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-[#F9A826] focus:border-transparent"
              required
            />
            <button 
              type="submit"
              className="bg-[#F9A826] hover:bg-[#e89010] text-white font-medium px-6 py-3 rounded-md transition-colors whitespace-nowrap"
            >
              S'inscrire
            </button>
          </form>
          
          {isSubmitted && (
            <div className="mt-4 text-sm bg-white/10 inline-block py-2 px-4 rounded-md">
              Merci ! Vous êtes maintenant inscrit à notre newsletter.
            </div>
          )}
          
          <p className="text-sm mt-4 opacity-70">
            Nous respectons votre vie privée. Aucun spam, juste des informations pertinentes.
          </p>
        </div>
      </div>
    </section>
  );
};

export default NewsletterCTA;