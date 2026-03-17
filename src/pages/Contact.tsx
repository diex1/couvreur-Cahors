import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, Send, Phone, Mail, MapPin } from 'lucide-react';

export default function Contact() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 1500);
  };

  return (
    <div className="py-32 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 min-h-screen flex flex-col justify-center snap-start">
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-black text-ardoise mb-6 tracking-tight">Demander un Devis Gratuit</h1>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto font-medium">
          Remplissez le formulaire ci-dessous pour obtenir une estimation gratuite de vos travaux de toiture. Réponse sous 48h.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 max-w-6xl mx-auto w-full">
        
        {/* Contact Info */}
        <div className="lg:col-span-1 space-y-8">
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
            <h3 className="text-2xl font-bold text-ardoise mb-6">Nos Coordonnées</h3>
            <ul className="space-y-6">
              <li className="flex items-start">
                <div className="bg-terre-cuite/10 p-3 rounded-full mr-4 shrink-0">
                  <Phone className="w-6 h-6 text-terre-cuite" />
                </div>
                <div>
                  <p className="font-bold text-ardoise text-lg">Téléphone</p>
                  <a href="tel:0600000000" className="text-gray-600 hover:text-terre-cuite transition-colors">06 00 00 00 00</a>
                  <p className="text-sm text-terre-cuite font-medium mt-1">Urgence 7j/7</p>
                </div>
              </li>
              <li className="flex items-start">
                <div className="bg-terre-cuite/10 p-3 rounded-full mr-4 shrink-0">
                  <Mail className="w-6 h-6 text-terre-cuite" />
                </div>
                <div>
                  <p className="font-bold text-ardoise text-lg">Email</p>
                  <a href="mailto:contact@couvreur-montauban.fr" className="text-gray-600 hover:text-terre-cuite transition-colors">contact@couvreur-montauban.fr</a>
                </div>
              </li>
              <li className="flex items-start">
                <div className="bg-terre-cuite/10 p-3 rounded-full mr-4 shrink-0">
                  <MapPin className="w-6 h-6 text-terre-cuite" />
                </div>
                <div>
                  <p className="font-bold text-ardoise text-lg">Zone d'intervention</p>
                  <p className="text-gray-600">Montauban et 50km aux alentours (Tarn-et-Garonne)</p>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Form */}
        <div className="lg:col-span-2">
          <div className="bg-white p-8 md:p-10 rounded-2xl shadow-xl border border-gray-100 relative overflow-hidden">
            <AnimatePresence mode="wait">
              {!isSubmitted ? (
                <motion.form 
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3 }}
                  onSubmit={handleSubmit} 
                  className="space-y-6"
                >
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-bold text-gray-700 mb-2 uppercase tracking-wider">Nom complet *</label>
                      <input type="text" required className="w-full border-2 border-gray-200 rounded-xl px-5 py-3 focus:ring-0 focus:border-terre-cuite outline-none transition-colors bg-gray-50 focus:bg-white" placeholder="Jean Dupont" />
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-gray-700 mb-2 uppercase tracking-wider">Téléphone *</label>
                      <input type="tel" required className="w-full border-2 border-gray-200 rounded-xl px-5 py-3 focus:ring-0 focus:border-terre-cuite outline-none transition-colors bg-gray-50 focus:bg-white" placeholder="06 00 00 00 00" />
                    </div>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2 uppercase tracking-wider">Email</label>
                    <input type="email" className="w-full border-2 border-gray-200 rounded-xl px-5 py-3 focus:ring-0 focus:border-terre-cuite outline-none transition-colors bg-gray-50 focus:bg-white" placeholder="jean.dupont@email.com" />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2 uppercase tracking-wider">Type de travaux</label>
                    <select className="w-full border-2 border-gray-200 rounded-xl px-5 py-3 focus:ring-0 focus:border-terre-cuite outline-none transition-colors bg-gray-50 focus:bg-white appearance-none">
                      <option value="">Sélectionnez un type de travaux...</option>
                      <option value="renovation">Rénovation complète</option>
                      <option value="reparation">Réparation / Fuite</option>
                      <option value="demoussage">Démoussage / Entretien</option>
                      <option value="isolation">Isolation toiture</option>
                      <option value="autre">Autre demande</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2 uppercase tracking-wider">Description du projet *</label>
                    <textarea required rows={4} className="w-full border-2 border-gray-200 rounded-xl px-5 py-3 focus:ring-0 focus:border-terre-cuite outline-none transition-colors bg-gray-50 focus:bg-white resize-none" placeholder="Décrivez brièvement vos besoins..."></textarea>
                  </div>
                  
                  <button 
                    type="submit" 
                    disabled={isSubmitting}
                    className="w-full bg-terre-cuite hover:bg-ardoise text-white font-black py-4 rounded-xl transition-colors text-lg shadow-lg flex items-center justify-center disabled:opacity-70 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? (
                      <span className="flex items-center">
                        <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        Envoi en cours...
                      </span>
                    ) : (
                      <span className="flex items-center">
                        Envoyer la demande <Send className="w-5 h-5 ml-2" />
                      </span>
                    )}
                  </button>
                  <p className="text-xs text-gray-500 text-center font-medium mt-4">
                    Vos données personnelles sont traitées de manière confidentielle et ne seront jamais partagées.
                  </p>
                </motion.form>
              ) : (
                <motion.div 
                  key="success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center justify-center py-12 text-center h-full"
                >
                  <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mb-6">
                    <CheckCircle2 className="w-10 h-10 text-green-600" />
                  </div>
                  <h3 className="text-3xl font-black text-ardoise mb-4">Demande envoyée !</h3>
                  <p className="text-lg text-gray-600 mb-8 max-w-md">
                    Merci pour votre confiance. Notre équipe a bien reçu votre demande et vous recontactera sous 48h ouvrées.
                  </p>
                  <button 
                    onClick={() => setIsSubmitted(false)}
                    className="text-terre-cuite font-bold hover:underline"
                  >
                    Envoyer une autre demande
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}
