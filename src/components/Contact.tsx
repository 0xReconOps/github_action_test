import React, { useState } from 'react';
import { Phone, Mail, MapPin, MessageSquare, Send } from 'lucide-react';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    memberType: 'individual',
    sponsor: '',
    message: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real implementation, this would send the form data to a server
    console.log('Form submitted:', formData);
    alert('Merci pour votre message ! Nous vous contacterons bientôt.');
    setFormData({
      name: '',
      email: '',
      phone: '',
      memberType: 'individual',
      sponsor: '',
      message: '',
    });
  };

  return (
    <section id="contact" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">Contactez-Nous</h2>
          <div className="w-20 h-1 bg-[#3A7CA5] mx-auto mb-6"></div>
          <p className="max-w-3xl mx-auto text-lg text-gray-600">
            Vous souhaitez rejoindre notre communauté ou obtenir plus d'informations ? 
            N'hésitez pas à nous contacter. Nous vous répondrons dans les plus brefs délais.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-gray-50 p-8 rounded-lg shadow-md">
            <h3 className="text-2xl font-bold text-gray-800 mb-6">Formulaire d'Adhésion</h3>
            <form onSubmit={handleSubmit}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                <div>
                  <label htmlFor="name" className="block text-gray-700 mb-2">Nom Complet*</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#3A7CA5]"
                    required
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-gray-700 mb-2">Email*</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#3A7CA5]"
                    required
                  />
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                <div>
                  <label htmlFor="phone" className="block text-gray-700 mb-2">Téléphone*</label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#3A7CA5]"
                    required
                  />
                </div>
                <div>
                  <label htmlFor="memberType" className="block text-gray-700 mb-2">Type de Membre*</label>
                  <select
                    id="memberType"
                    name="memberType"
                    value={formData.memberType}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#3A7CA5]"
                    required
                  >
                    <option value="individual">Individuel</option>
                    <option value="family">Familial</option>
                  </select>
                </div>
              </div>
              <div className="mb-4">
                <label htmlFor="sponsor" className="block text-gray-700 mb-2">Parrain (si applicable)</label>
                <input
                  type="text"
                  id="sponsor"
                  name="sponsor"
                  value={formData.sponsor}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#3A7CA5]"
                />
              </div>
              <div className="mb-6">
                <label htmlFor="message" className="block text-gray-700 mb-2">Message</label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={4}
                  className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#3A7CA5]"
                ></textarea>
              </div>
              <button
                type="submit"
                className="bg-[#3A7CA5] hover:bg-[#2a5d7c] text-white font-medium py-3 px-8 rounded-md transition-colors inline-flex items-center"
              >
                <Send className="mr-2 h-5 w-5" />
                Envoyer
              </button>
            </form>
          </div>

          <div>
            <div className="bg-[#3A7CA5] text-white p-8 rounded-lg shadow-md mb-8">
              <h3 className="text-2xl font-bold mb-6">Informations de Contact</h3>
              <div className="space-y-4">
                <div className="flex items-start">
                  <MapPin className="h-6 w-6 mr-4 text-[#F9A826]" />
                  <div>
                    <h4 className="font-semibold mb-1">Adresse</h4>
                    <p>Cotonou, Bénin</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <Phone className="h-6 w-6 mr-4 text-[#F9A826]" />
                  <div>
                    <h4 className="font-semibold mb-1">Téléphone</h4>
                    <p>+229 01 43 22 54 31</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <Mail className="h-6 w-6 mr-4 text-[#F9A826]" />
                  <div>
                    <h4 className="font-semibold mb-1">Email</h4>
                    <p>contact@cch-community.org</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white p-8 rounded-lg shadow-md">
              <h3 className="text-2xl font-bold text-gray-800 mb-6">Contactez-nous via WhatsApp</h3>
              <p className="text-gray-600 mb-6">
                Pour une réponse rapide, n'hésitez pas à nous contacter directement via WhatsApp. 
                Notre équipe est disponible pour répondre à toutes vos questions.
              </p>
              <a 
                href="https://wa.me/22943225431" 
                className="bg-[#25D366] hover:bg-[#128C7E] text-white font-medium py-3 px-8 rounded-md transition-colors inline-flex items-center"
              >
                <MessageSquare className="mr-2 h-5 w-5" />
                Discuter sur WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;