import React, { useRef, useEffect, useState } from 'react';
import { motion, useScroll, useTransform, useMotionValueEvent, AnimatePresence } from 'framer-motion';
import { CheckCircle2, Euro, Leaf, Shield, ArrowRight, ChevronDown } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import BeforeAfterSlider from '../components/BeforeAfterSlider';

const aidesData = [
  { 
    id: "maprimerenov",
    title: "MaPrimeRénov'", 
    icon: Euro, 
    desc: "L'aide principale de l'État pour la rénovation énergétique. Calculée en fonction de vos revenus et du gain écologique des travaux.",
    points: ["Jusqu'à 75€/m² pour l'isolation", "Versée à la fin des travaux", "Cumulable avec les CEE"],
    context: "Idéal pour les propriétaires occupants ou bailleurs d'un logement de plus de 15 ans. Elle fonctionne particulièrement bien pour l'isolation des combles ou le remplacement complet de votre toiture si cela inclut une amélioration énergétique significative.",
    beforeImg: "https://images.unsplash.com/photo-1605810230434-7631ac76ec81?q=80&w=800",
    afterImg: "https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=800"
  },
  { 
    id: "cee",
    title: "Prime CEE", 
    icon: Leaf, 
    desc: "Les Certificats d'Économies d'Énergie sont des primes versées par les fournisseurs d'énergie pour financer vos travaux d'isolation.",
    points: ["Accessible à tous sans condition", "Déduite directement du devis", "Montant variable selon surface"],
    context: "Accessible à tous les ménages, sans condition de revenus. Cette prime est très efficace pour réduire immédiatement le coût de vos travaux d'isolation de toiture, car elle peut être déduite directement de notre devis.",
    beforeImg: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?q=80&w=800",
    afterImg: "https://images.unsplash.com/photo-1621252179027-94459d278660?q=80&w=800"
  },
  { 
    id: "eco-ptz",
    title: "Éco-PTZ", 
    icon: Shield, 
    desc: "Un prêt à taux zéro pour financer le reste à charge de vos travaux de rénovation énergétique sans faire d'avance de trésorerie.",
    points: ["Jusqu'à 50 000€ d'emprunt", "Remboursement sur 20 ans", "Aucun intérêt à payer"],
    context: "Parfait si vous entreprenez des travaux de rénovation globale ou un bouquet de travaux (ex: isolation toiture + changement de fenêtres). Il vous permet de financer le reste à charge sans payer d'intérêts.",
    beforeImg: "https://images.unsplash.com/photo-1616423640778-28d1b53229bd?q=80&w=800",
    afterImg: "https://images.unsplash.com/photo-1463620910506-d0458143143e?q=80&w=800"
  },
  { 
    id: "tva-reduite",
    title: "TVA Réduite 5,5%", 
    icon: CheckCircle2, 
    desc: "Bénéficiez d'une TVA à taux réduit sur la fourniture et la pose des matériaux d'isolation thermique de votre toiture.",
    points: ["Application directe sur facture", "Concerne les travaux induits", "Logement achevé depuis > 2 ans"],
    context: "S'applique automatiquement sur votre facture pour tous les travaux d'amélioration de la qualité énergétique de votre logement (achevé depuis plus de 2 ans). C'est une aide immédiate et sans démarche complexe.",
    beforeImg: "https://images.unsplash.com/photo-1590080875515-8a3a8dc5735e?q=80&w=800",
    afterImg: "https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=800"
  }
];

export default function AidesFinancieres() {
  const location = useLocation();
  const horizontalScrollRef = useRef<HTMLDivElement>(null);
  const [activeAideIndex, setActiveAideIndex] = useState(0);
  const [openAideContext, setOpenAideContext] = useState<number | null>(null);

  const scrollToAide = (index: number) => {
    const isMobile = window.innerWidth < 768;
    const containerId = isMobile ? 'aides-scroll-mobile' : 'aides-scroll-desktop';
    const container = document.getElementById(containerId);
    if (container) {
      const card = container.children[index] as HTMLElement;
      if (card) {
        container.scrollTo({
          left: card.offsetLeft - container.offsetLeft - (container.clientWidth - card.clientWidth) / 2,
          behavior: 'smooth'
        });
      }
      setActiveAideIndex(index);
    }
  };

  const handleScroll = (e: React.UIEvent<HTMLDivElement>) => {
    const container = e.currentTarget;
    const scrollLeft = container.scrollLeft;
    const itemWidth = container.scrollWidth / aidesData.length;
    const index = Math.round(scrollLeft / itemWidth);
    if (index !== activeAideIndex) {
      setActiveAideIndex(index);
    }
  };

  // Handle hash navigation for horizontal scroll
  useEffect(() => {
    if (location.hash) {
      const hash = location.hash.replace('#', '');
      const items = ['maprimerenov', 'cee', 'eco-ptz', 'tva-reduite'];
      const index = items.indexOf(hash);
      
      if (index !== -1) {
        setTimeout(() => {
          const isMobile = window.innerWidth < 768;
          const containerId = isMobile ? 'aides-scroll-mobile' : 'aides-scroll-desktop';
          const container = document.getElementById(containerId);
          if (container) {
            const card = container.children[index] as HTMLElement;
            if (card) {
              container.scrollTo({
                left: card.offsetLeft - container.offsetLeft - (container.clientWidth - card.clientWidth) / 2,
                behavior: 'smooth'
              });
            }
            setActiveAideIndex(index);
            // Also scroll the page to the section
            const section = container.closest('section');
            if (section) {
              window.scrollTo({ top: section.offsetTop, behavior: 'smooth' });
            }
          }
        }, 100);
      }
    }
  }, [location]);
  const fadeUp = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
  };

  return (
    <div className="flex flex-col overflow-hidden bg-blanc-casse">
      {/* HERO SECTION */}
      <section className="relative h-screen min-h-[400px] flex items-center justify-center overflow-hidden bg-ardoise snap-start">
        <motion.div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1589939705384-5185137a7f0f?q=80&w=2070&auto=format&fit=crop" 
            alt="Aides financières" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-ardoise/70 mix-blend-multiply"></div>
        </motion.div>
        
        <div className="relative z-10 text-center pt-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
          <motion.div 
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}
            className="inline-flex items-center bg-white/10 text-white px-5 py-2 rounded-full text-sm font-bold mb-6 backdrop-blur-md border border-white/20 shadow-xl"
          >
            <Shield className="w-4 h-4 mr-2 text-terre-cuite" /> Entreprise RGE Qualibat
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.1 }}
            className="text-5xl md:text-7xl font-black text-white mb-6 tracking-tight drop-shadow-2xl"
          >
            Financez vos <span className="text-transparent bg-clip-text bg-gradient-to-r from-terre-cuite to-orange-400">Travaux</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl text-gray-200 max-w-3xl mx-auto font-medium drop-shadow-md"
          >
            Jusqu'à 75% de vos travaux d'isolation de toiture pris en charge par l'État. Nous vous accompagnons de A à Z dans vos démarches.
          </motion.p>
        </div>
      </section>

      {/* SECTION 2 - AIDES (Horizontal Slider) */}
      <section className="relative bg-ardoise hidden md:block py-24 snap-start">
        <div className="flex flex-col justify-center overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full mb-8 shrink-0">
            <h2 className="text-4xl md:text-6xl font-black text-white mb-4 tracking-tight">Les aides disponibles</h2>
            <p className="text-xl text-gray-400 max-w-2xl mb-8">Découvrez les dispositifs pour financer votre rénovation.</p>
            
            {/* Navigation Menu */}
            <div className="flex gap-4 overflow-x-auto custom-scrollbar pb-4">
              {aidesData.map((aide, i) => (
                <button
                  key={i}
                  onClick={() => scrollToAide(i)}
                  className={`px-6 py-3 rounded-full font-bold transition-all whitespace-nowrap flex items-center gap-2 ${
                    activeAideIndex === i 
                      ? 'bg-terre-cuite text-white shadow-[0_0_20px_rgba(195,90,40,0.4)]' 
                      : 'bg-white/10 text-white/60 hover:bg-white/20'
                  }`}
                >
                  <aide.icon className="w-4 h-4" />
                  {aide.title}
                </button>
              ))}
            </div>
          </div>
          
          <div 
            id="aides-scroll-desktop"
            onScroll={handleScroll}
            className="flex gap-[4vw] px-[4vw] w-full overflow-x-auto snap-x snap-mandatory custom-scrollbar items-center pb-12"
          >
            {aidesData.map((aide, i) => (
              <div key={i} id={aide.id} className="w-[85vw] max-w-[1200px] h-[70vh] min-h-[550px] bg-white rounded-[2rem] shadow-2xl overflow-hidden flex flex-col md:flex-row shrink-0 snap-center">
                {/* Contenu Texte */}
                <div className="w-full md:w-1/2 p-10 flex flex-col justify-center overflow-y-auto">
                  <div className="w-16 h-16 bg-terre-cuite/10 rounded-2xl flex items-center justify-center mb-6 shrink-0">
                    <aide.icon className="w-8 h-8 text-terre-cuite" />
                  </div>
                  <h3 className="text-4xl font-black text-ardoise mb-4">{aide.title}</h3>
                  <p className="text-gray-600 mb-6 text-lg leading-relaxed">{aide.desc}</p>
                  
                  <div className="mb-6">
                    <button 
                      onClick={() => setOpenAideContext(openAideContext === i ? null : i)}
                      className="flex items-center justify-between w-full bg-blanc-casse p-4 rounded-xl hover:bg-gray-100 transition-colors"
                    >
                      <span className="font-bold text-ardoise text-lg">Dans quel contexte l'utiliser ?</span>
                      <ChevronDown className={`w-5 h-5 text-terre-cuite transition-transform duration-300 ${openAideContext === i ? 'rotate-180' : ''}`} />
                    </button>
                    <AnimatePresence>
                      {openAideContext === i && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          className="overflow-hidden"
                        >
                          <p className="p-4 text-gray-700 bg-white border border-gray-100 rounded-b-xl shadow-sm mt-1">
                            {aide.context}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  <ul className="space-y-4">
                    {aide.points.map((point, j) => (
                      <li key={j} className="flex items-start">
                        <CheckCircle2 className="w-6 h-6 text-terre-cuite mr-3 shrink-0" />
                        <span className="text-gray-700 font-medium text-lg">{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                {/* Slider Avant/Après */}
                <div className="w-full md:w-1/2 h-full relative bg-gray-100">
                  <BeforeAfterSlider before={aide.beforeImg} after={aide.afterImg} />
                  <div className="absolute top-4 right-4 bg-black/50 backdrop-blur-md text-white px-4 py-2 rounded-full text-sm font-bold z-10">
                    Exemple de réalisation
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mobile fallback for Aides */}
      <section className="py-24 px-4 sm:px-6 bg-ardoise md:hidden">
        <div className="mb-8">
          <h2 className="text-4xl font-black text-white mb-4 tracking-tight">Les aides disponibles</h2>
          <p className="text-xl text-gray-400">Découvrez les dispositifs pour financer votre rénovation.</p>
        </div>
        
        {/* Navigation Menu Mobile */}
        <div className="flex gap-3 overflow-x-auto custom-scrollbar pb-4 mb-6">
          {aidesData.map((aide, i) => (
            <button
              key={i}
              onClick={() => scrollToAide(i)}
              className={`px-4 py-2 rounded-full font-bold transition-all whitespace-nowrap flex items-center gap-2 text-sm ${
                activeAideIndex === i 
                  ? 'bg-terre-cuite text-white shadow-[0_0_15px_rgba(195,90,40,0.4)]' 
                  : 'bg-white/10 text-white/60 hover:bg-white/20'
              }`}
            >
              <aide.icon className="w-4 h-4" />
              {aide.title}
            </button>
          ))}
        </div>

        <div 
          id="aides-scroll-mobile"
          onScroll={handleScroll}
          className="flex overflow-x-auto gap-6 pb-8 snap-x snap-mandatory custom-scrollbar"
        >
          {aidesData.map((aide, i) => (
            <div key={i} id={`${aide.id}-mobile`} className="w-[85vw] bg-white rounded-3xl overflow-hidden shrink-0 snap-center flex flex-col">
              <div className="h-[250px] relative">
                <BeforeAfterSlider before={aide.beforeImg} after={aide.afterImg} />
              </div>
              <div className="p-8 flex flex-col grow">
                <div className="flex items-center mb-4">
                  <aide.icon className="w-8 h-8 text-terre-cuite mr-3" />
                  <h3 className="text-2xl font-black text-ardoise">{aide.title}</h3>
                </div>
                <p className="text-gray-600 font-medium mb-6">{aide.desc}</p>
                
                <div className="mb-6 mt-auto">
                  <button 
                    onClick={() => setOpenAideContext(openAideContext === i ? null : i)}
                    className="flex items-center justify-between w-full bg-blanc-casse p-4 rounded-xl hover:bg-gray-100 transition-colors"
                  >
                    <span className="font-bold text-ardoise text-sm">Dans quel contexte l'utiliser ?</span>
                    <ChevronDown className={`w-5 h-5 text-terre-cuite transition-transform duration-300 ${openAideContext === i ? 'rotate-180' : ''}`} />
                  </button>
                  <AnimatePresence>
                    {openAideContext === i && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="overflow-hidden"
                      >
                        <p className="p-4 text-gray-700 bg-white border border-gray-100 rounded-b-xl shadow-sm mt-1 text-sm">
                          {aide.context}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA SECTION */}
      <motion.section 
        initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}
        className="py-20 bg-ardoise text-white text-center px-4 sm:px-6 lg:px-8 flex items-center justify-center snap-start"
      >
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-black mb-6">Estimez vos aides en 2 minutes</h2>
          <p className="text-xl text-gray-300 mb-10">
            Contactez-nous pour une étude personnalisée de votre projet et découvrez le montant exact des aides auxquelles vous avez droit.
          </p>
          <Link to="/devis-gratuit" className="inline-flex items-center justify-center bg-terre-cuite hover:bg-white hover:text-terre-cuite text-white px-10 py-5 rounded-full font-black text-xl transition-all duration-300 shadow-[0_0_40px_rgba(195,90,40,0.4)] hover:shadow-[0_0_40px_rgba(255,255,255,0.4)] hover:-translate-y-1">
            Demander une simulation <ArrowRight className="w-6 h-6 ml-3" />
          </Link>
        </div>
      </motion.section>
    </div>
  );
}
