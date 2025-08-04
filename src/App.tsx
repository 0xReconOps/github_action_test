import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Mission from './components/Mission';
import Benefits from './components/Benefits';
import Partners from './components/Partners';
import Events from './components/Events';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import NewsletterCTA from './components/NewsletterCTA';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <Hero />
      <Mission />
      <Benefits />
      <Testimonials />
      <Partners />
      <Events />
      <NewsletterCTA />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;