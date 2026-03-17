import { CheckCircle2, Phone, ArrowRight, Shield, ShieldCheck, Clock, MapPin, Star, AlertTriangle, ChevronRight, ChevronLeft, ChevronDown } from 'lucide-react';
import { Link } from 'react-router-dom';
import React, { useRef, useState } from 'react';
import { motion, useScroll, useTransform, useMotionValueEvent, AnimatePresence } from 'framer-motion';
import BeforeAfterSlider from '../components/BeforeAfterSlider';

export default function Home() {
  const { scrollY } = useScroll();
  
  // Parallax for Hero
  const heroY = useTransform(scrollY, [0, 1000], [0, 400]);
  const heroOpacity = useTransform(scrollY, [0, 600], [1, 0]);

  // Horizontal Scroll for Materials
  const horizontalScrollRef = useRef<HTMLDivElement>(null);
  const [activeMaterialIndex, setActiveMaterialIndex] = useState(0);
  const [openMaterialContext, setOpenMaterialContext] = useState<number | null>(null);

  const materialsData = [
    { 
      id: "tuiles-canal",
      title: "Tuiles canal", 
      desc: "Tradition du Sud-Ouest, ventilation naturelle. Remplacement des tuiles poreuses et réfection de l'étanchéité.", 
      context: "Idéal pour les toitures traditionnelles à faible pente. La tuile canal assure une excellente ventilation sous toiture et s'intègre parfaitement dans le paysage architectural local.",
      beforeImg: "https://images.unsplash.com/photo-1518458028785-8fbcd101ebb9?q=80&w=800&grayscale=true",
      afterImg: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?q=80&w=800"
    },
    { 
      id: "ardoises",
      title: "Ardoises", 
      desc: "Élégance, durabilité 100 ans. Remplacement des ardoises cassées et rénovation complète.", 
      context: "Parfait pour les toitures à forte pente. L'ardoise offre une longévité exceptionnelle (souvent plus de 100 ans) et une esthétique noble et intemporelle.",
      beforeImg: "https://images.unsplash.com/photo-1590080875515-8a3a8dc5735e?q=80&w=800&grayscale=true",
      afterImg: "https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=800"
    },
    { 
      id: "tuiles-mecaniques",
      title: "Tuiles mécaniques", 
      desc: "Rapport qualité/prix, étanchéité renforcée. Remise à neuf de la couverture.", 
      context: "Le choix le plus courant pour un excellent rapport qualité/prix. L'emboîtement des tuiles garantit une étanchéité optimale même par vent fort.",
      beforeImg: "https://images.unsplash.com/photo-1616423640778-28d1b53229bd?q=80&w=800&grayscale=true",
      afterImg: "https://images.unsplash.com/photo-1605810230434-7631ac76ec81?q=80&w=800"
    },
    { 
      id: "zinc-bac-acier",
      title: "Zinc & Bac Acier", 
      desc: "Moderne, étanche, sans entretien. Rénovation des toitures à faible pente.", 
      context: "La solution incontournable pour les toits à très faible pente ou les extensions modernes. Matériau léger, durable et nécessitant très peu d'entretien.",
      beforeImg: "https://images.unsplash.com/photo-1518458028785-8fbcd101ebb9?q=80&w=800&grayscale=true",
      afterImg: "https://images.unsplash.com/photo-1621252179027-94459d278660?q=80&w=800"
    }
  ];

  const scrollToMaterial = (index: number) => {
    const isMobile = window.innerWidth < 768;
    const containerId = isMobile ? 'materials-scroll-mobile' : 'materials-scroll-desktop';
    const container = document.getElementById(containerId);
    if (container) {
      const card = container.children[index] as HTMLElement;
      if (card) {
        container.scrollTo({
          left: card.offsetLeft - container.offsetLeft - (container.clientWidth - card.clientWidth) / 2,
          behavior: 'smooth'
        });
      }
      setActiveMaterialIndex(index);
    }
  };

  const handleScroll = (e: React.UIEvent<HTMLDivElement>) => {
    const container = e.currentTarget;
    const scrollLeft = container.scrollLeft;
    const itemWidth = container.scrollWidth / materialsData.length;
    const index = Math.round(scrollLeft / itemWidth);
    if (index !== activeMaterialIndex) {
      setActiveMaterialIndex(index);
    }
  };

  // Fade up variant
  const fadeUp = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
  };

  return (
    <div className="flex flex-col overflow-hidden">
      {/* SECTION 1 - HERO (Apple-style Parallax) */}
      <section className="relative h-screen min-h-[700px] flex items-center justify-center overflow-hidden bg-ardoise snap-start">
        <motion.div style={{ y: heroY, opacity: heroOpacity }} className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1632759145351-1d592919f522?q=80&w=2070&auto=format&fit=crop" 
            alt="Artisan couvreur sur un toit en tuiles" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-ardoise/60 mix-blend-multiply"></div>
          <div className="absolute inset-0 bg-gradient-to-b from-ardoise/80 via-transparent to-ardoise"></div>
        </motion.div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pt-20 text-center">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-4xl mx-auto flex flex-col items-center"
          >
            <div className="inline-flex items-center bg-white/10 backdrop-blur-md border border-white/20 text-white px-5 py-2 rounded-full text-sm font-bold mb-8 shadow-2xl">
              <Shield className="w-4 h-4 mr-2 text-terre-cuite" /> Artisan RGE Qualibat
            </div>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-black text-white leading-[1.1] tracking-tight mb-8 drop-shadow-2xl">
              Couvreur à <span className="text-transparent bg-clip-text bg-gradient-to-r from-terre-cuite to-orange-400">Montauban</span>
            </h1>
            <p className="text-xl md:text-3xl text-gray-200 mb-12 font-medium max-w-2xl drop-shadow-md leading-relaxed">
              Votre toiture protégée pour 30 ans. <br className="hidden md:block"/> Charpente, Couverture, Zinguerie.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-5 w-full sm:w-auto">
              <Link to="/devis-gratuit" className="bg-terre-cuite hover:bg-white hover:text-terre-cuite text-white text-center px-10 py-5 rounded-full font-black text-lg transition-all duration-300 shadow-[0_0_40px_rgba(195,90,40,0.4)] hover:shadow-[0_0_40px_rgba(255,255,255,0.4)] hover:-translate-y-1">
                Devis gratuit sous 48h
              </Link>
              <a href="tel:0600000000" className="bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/30 text-white text-center px-10 py-5 rounded-full font-bold text-lg transition-all duration-300 flex items-center justify-center hover:-translate-y-1">
                <Phone className="w-5 h-5 mr-3" />
                06 00 00 00 00
              </a>
            </div>
          </motion.div>
        </div>

        <motion.div 
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.5, duration: 1 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center text-white/50"
        >
          <span className="text-xs uppercase tracking-widest mb-2 font-bold">Découvrir</span>
          <div className="w-px h-12 bg-white/20 relative overflow-hidden">
            <motion.div animate={{ y: [0, 48] }} transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }} className="absolute top-0 left-0 w-full h-1/2 bg-white" />
          </div>
        </motion.div>
      </section>

      {/* SECTION 5 - URGENCE & BANDEAU */}
      <section className="min-h-screen flex flex-col items-center justify-center py-20 px-4 sm:px-6 lg:px-8 w-full snap-start bg-blanc-casse">
        <div className="max-w-7xl mx-auto w-full flex flex-col gap-12">
          {/* BANDEAU DE CONFIANCE */}
          <motion.div 
            initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer}
            className="bg-white shadow-xl rounded-2xl p-6 md:p-8 border border-gray-100"
          >
            <div className="grid grid-cols-2 md:grid-cols-5 gap-6 text-center md:text-left">
              {[
                { icon: CheckCircle2, text: "RGE certifié" },
                { icon: Shield, text: "Garantie décennale" },
                { icon: Clock, text: "Devis sous 48h" },
                { icon: MapPin, text: "Rayon de 50 km" },
                { icon: Star, text: "350+ chantiers", extraClass: "col-span-2 md:col-span-1 fill-terre-cuite" }
              ].map((item, i) => (
                <motion.div key={i} variants={fadeUp} className={`flex flex-col md:flex-row items-center md:justify-center gap-3 ${item.extraClass || ''}`}>
                  <item.icon className={`w-8 h-8 text-terre-cuite shrink-0 ${item.extraClass || ''}`} />
                  <span className="font-bold text-sm md:text-base text-ardoise">{item.text}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* URGENCE */}
          <motion.div 
            initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}
            className="bg-urgence text-white rounded-3xl p-8 md:p-12 shadow-2xl relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-8 transform hover:scale-[1.01] transition-transform duration-500"
          >
            <div className="absolute top-0 right-0 -mt-16 -mr-16 opacity-10">
              <AlertTriangle className="w-64 h-64" />
            </div>
            <div className="relative z-10 flex-1">
              <div className="flex items-center gap-4 mb-4">
                <AlertTriangle className="w-10 h-10 md:w-12 md:h-12 animate-pulse" />
                <h2 className="text-4xl md:text-5xl font-black tracking-tight">URGENCE TOITURE</h2>
              </div>
              <h3 className="text-2xl md:text-3xl font-bold mb-3">FUITE, TEMPÊTE, GRÊLE</h3>
              <p className="text-xl md:text-2xl text-white/90 mb-6 max-w-2xl font-medium">
                Intervention rapide dans le Tarn-et-Garonne et départements limitrophes. Bâchage provisoire sous 24h.
              </p>
            </div>
            <div className="relative z-10 w-full md:w-auto text-center">
              <p className="font-bold mb-4 text-white/90 uppercase tracking-widest text-sm">Disponible 7j/7</p>
              <a href="tel:0600000000" className="inline-flex items-center justify-center w-full md:w-auto bg-white text-urgence hover:bg-gray-100 px-10 py-5 rounded-full font-black text-2xl md:text-3xl transition-transform transform hover:scale-105 shadow-xl">
                <Phone className="w-8 h-8 mr-4" />
                06 00 00 00 00
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* SECTION 2 - SERVICES */}
      <section className="min-h-screen flex items-center justify-center py-24 bg-white snap-start">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-black text-ardoise mb-6 tracking-tight">Nos Services de Couverture</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto font-medium">
              De la construction neuve à la rénovation complète, nous maîtrisons toutes les techniques de toiture.
            </p>
          </motion.div>

          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={staggerContainer} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { title: "Rénovation de toiture", img: "https://images.unsplash.com/photo-1628744448840-55bdb2497bd4?q=80&w=800", tag: "Rénovation", desc: "Réfection complète ou partielle. Remplacement de tuiles, traitement de charpente, étanchéité (faîtage, noue).", link: "/renovation-toiture-montauban" },
              { title: "Charpente", img: "https://images.unsplash.com/photo-1589939705384-5185137a7f0f?q=80&w=800", tag: "Structure", desc: "Création et modification de charpente traditionnelle et fermette. Pose de chevrons, pannes et voliges.", link: "/charpente-montauban" },
              { title: "Zinguerie", img: "https://images.unsplash.com/photo-1518458028785-8fbcd101ebb9?q=80&w=800", tag: "Évacuation", desc: "Pose et réparation de gouttières, chéneaux, descentes EP, solins et abergements de cheminée.", link: "/zinguerie-montauban" },
              { title: "Isolation sous toiture", img: "https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=800", tag: "Économies", desc: "Isolation thermique par l'extérieur (Sarking) ou l'intérieur. Pose d'écran sous-toiture et pare-vapeur.", link: "/isolation-toiture-montauban" }
            ].map((service, i) => (
              <motion.div key={i} variants={fadeUp}>
                <Link to={service.link} className="group bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 flex flex-col h-full border border-gray-100 hover:-translate-y-2">
                  <div className="h-56 overflow-hidden relative">
                    <img src={service.img} alt={service.title} loading="lazy" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" referrerPolicy="no-referrer" />
                    <div className="absolute inset-0 bg-gradient-to-t from-ardoise/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                    <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-md px-4 py-1.5 rounded-full text-xs font-bold text-ardoise uppercase tracking-wider shadow-sm">{service.tag}</div>
                  </div>
                  <div className="p-8 flex-1 flex flex-col">
                    <h3 className="text-2xl font-bold text-ardoise mb-4 group-hover:text-terre-cuite transition-colors">{service.title}</h3>
                    <p className="text-gray-600 mb-6 flex-1 text-base leading-relaxed">{service.desc}</p>
                    <span className="text-terre-cuite font-bold flex items-center text-sm uppercase tracking-wider group-hover:translate-x-2 transition-transform">En savoir plus <ArrowRight className="w-4 h-4 ml-2" /></span>
                  </div>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* [TEMPLATE_LOGIC]: SECTION 3 - TYPES DE TOITURES (Horizontal Scroll)
          Cette section utilise framer-motion pour créer un effet de défilement horizontal (scroll-jacking).
          La div parente a une hauteur de 300vh, ce qui permet de scroller vers le bas tout en gardant 
          le contenu "sticky" à l'écran. La valeur 'x' est transformée en fonction du scrollYProgress.
      */}
      {/* SECTION 3 - EXPERTISE MATERIAUX (Horizontal Slider) */}
      <section className="relative bg-ardoise hidden md:block py-24 snap-start">
        <div className="flex flex-col justify-center overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full mb-12 shrink-0">
            <h2 className="text-4xl md:text-6xl font-black text-white mb-4 tracking-tight">Notre Expertise Matériaux</h2>
            <p className="text-xl text-gray-400 max-w-2xl mb-8">Nous maîtrisons la pose et la réparation de tous types de couvertures.</p>
            
            {/* Navigation Menu */}
            <div className="flex gap-4 overflow-x-auto custom-scrollbar pb-4">
              {materialsData.map((material, i) => (
                <button
                  key={i}
                  onClick={() => scrollToMaterial(i)}
                  className={`px-6 py-3 rounded-full font-bold transition-all whitespace-nowrap ${
                    activeMaterialIndex === i 
                      ? 'bg-terre-cuite text-white shadow-[0_0_20px_rgba(195,90,40,0.4)]' 
                      : 'bg-white/10 text-white/60 hover:bg-white/20'
                  }`}
                >
                  {material.title}
                </button>
              ))}
            </div>
          </div>
          <div 
            id="materials-scroll-desktop"
            onScroll={handleScroll}
            className="flex gap-[5vw] px-[5vw] w-full overflow-x-auto snap-x snap-mandatory custom-scrollbar pb-12"
          >
            {materialsData.map((item, i) => (
              <div key={i} id={item.id} className="w-[85vw] max-w-[1200px] h-[70vh] min-h-[550px] bg-white rounded-[2rem] shadow-2xl overflow-hidden flex flex-col md:flex-row shrink-0 snap-center">
                <div className="w-full md:w-1/2 p-10 flex flex-col justify-center overflow-y-auto">
                  <h3 className="text-4xl font-black text-ardoise mb-6">{item.title}</h3>
                  <p className="text-xl text-gray-600 leading-relaxed mb-8">{item.desc}</p>
                  
                  <div className="mb-6 mt-auto">
                    <button 
                      onClick={() => setOpenMaterialContext(openMaterialContext === i ? null : i)}
                      className="flex items-center justify-between w-full bg-blanc-casse p-4 rounded-xl hover:bg-gray-100 transition-colors"
                    >
                      <span className="font-bold text-ardoise text-lg">Dans quel contexte l'utiliser ?</span>
                      <ChevronDown className={`w-5 h-5 text-terre-cuite transition-transform duration-300 ${openMaterialContext === i ? 'rotate-180' : ''}`} />
                    </button>
                    <AnimatePresence>
                      {openMaterialContext === i && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          className="overflow-hidden"
                        >
                          <p className="p-4 text-gray-700 bg-white border border-gray-100 rounded-b-xl shadow-sm mt-1">
                            {item.context}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </div>
                <div className="w-full md:w-1/2 h-full relative bg-gray-100">
                  <BeforeAfterSlider before={item.beforeImg} after={item.afterImg} />
                  <div className="absolute top-4 right-4 bg-black/50 backdrop-blur-md text-white px-4 py-2 rounded-full text-sm font-bold z-10">
                    Exemple de réalisation
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mobile fallback for Materials */}
      <section className="flex flex-col justify-center py-20 bg-ardoise md:hidden snap-start">
        <div className="px-4 mb-8">
          <h2 className="text-4xl font-black text-white mb-4 tracking-tight">Notre Expertise Matériaux</h2>
          <p className="text-xl text-gray-400">Nous maîtrisons la pose de tous types de couvertures.</p>
        </div>
        
        {/* Navigation Menu Mobile */}
        <div className="flex gap-3 overflow-x-auto custom-scrollbar px-4 pb-4 mb-6">
          {materialsData.map((material, i) => (
            <button
              key={i}
              onClick={() => scrollToMaterial(i)}
              className={`px-4 py-2 rounded-full font-bold transition-all whitespace-nowrap text-sm ${
                activeMaterialIndex === i 
                  ? 'bg-terre-cuite text-white shadow-[0_0_15px_rgba(195,90,40,0.4)]' 
                  : 'bg-white/10 text-white/60 hover:bg-white/20'
              }`}
            >
              {material.title}
            </button>
          ))}
        </div>

        <div 
          id="materials-scroll-mobile"
          onScroll={handleScroll}
          className="flex overflow-x-auto gap-4 px-4 pb-8 snap-x snap-mandatory custom-scrollbar"
        >
          {materialsData.map((item, i) => (
            <div key={i} id={`${item.id}-mobile`} className="w-[85vw] bg-white rounded-3xl overflow-hidden shrink-0 snap-center flex flex-col">
              <div className="h-[250px] relative">
                <BeforeAfterSlider before={item.beforeImg} after={item.afterImg} />
              </div>
              <div className="p-8 flex flex-col grow">
                <h3 className="text-2xl font-black text-ardoise mb-4">{item.title}</h3>
                <p className="text-gray-600 font-medium mb-6">{item.desc}</p>
                
                <div className="mb-6 mt-auto">
                  <button 
                    onClick={() => setOpenMaterialContext(openMaterialContext === i ? null : i)}
                    className="flex items-center justify-between w-full bg-blanc-casse p-4 rounded-xl hover:bg-gray-100 transition-colors"
                  >
                    <span className="font-bold text-ardoise text-sm">Dans quel contexte l'utiliser ?</span>
                    <ChevronDown className={`w-5 h-5 text-terre-cuite transition-transform duration-300 ${openMaterialContext === i ? 'rotate-180' : ''}`} />
                  </button>
                  <AnimatePresence>
                    {openMaterialContext === i && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="overflow-hidden"
                      >
                        <p className="p-4 text-gray-700 bg-white border border-gray-100 rounded-b-xl shadow-sm mt-1 text-sm">
                          {item.context}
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

      {/* [TEMPLATE_LOGIC]: SECTION 4 - AVANT / APRES
          Cette section utilise le composant BeforeAfterSlider.
          Pour l'industrialisation, les images passées en props (before/after) peuvent être remplacées
          par des images générées spécifiquement pour chaque artisan.
      */}
      <motion.section initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={fadeUp} className="pt-12 pb-24 bg-blanc-casse snap-start">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div className="max-w-2xl">
              <h2 className="text-4xl md:text-5xl font-black text-ardoise mb-6 tracking-tight">Nos Réalisations</h2>
              <p className="text-xl text-gray-600 font-medium">Découvrez la transformation de toitures abîmées en couvertures durables et esthétiques.</p>
            </div>
            <Link to="/realisations" className="bg-blanc-casse text-ardoise hover:bg-terre-cuite hover:text-white px-8 py-4 rounded-full font-bold transition-colors shrink-0">
              Voir tous les chantiers
            </Link>
          </div>

          <div className="bg-ardoise rounded-[2.5rem] overflow-hidden shadow-2xl text-white">
            <div className="grid grid-cols-1 lg:grid-cols-2">
              <div className="relative h-80 lg:h-auto group">
                {/* [TEMPLATE_LOGIC]: SLIDER AVANT/APRES (NANO BANANA)
                    Les images ci-dessous sont des exemples Unsplash.
                    Pour l'industrialisation, utilisez Gemini (Nano Banana) pour générer
                    une image d'une toiture abîmée (avant) et la même toiture rénovée (après).
                */}
                <BeforeAfterSlider 
                  before="https://images.unsplash.com/photo-1518458028785-8fbcd101ebb9?q=80&w=800&auto=format&fit=crop&grayscale=true"
                  after="https://images.unsplash.com/photo-1632759145351-1d592919f522?q=80&w=800&auto=format&fit=crop"
                />
              </div>
              <div className="p-10 md:p-16 flex flex-col justify-center">
                <div className="inline-block bg-white/10 px-4 py-1.5 rounded-full text-sm font-bold text-terre-cuite mb-6 w-max uppercase tracking-wider">Rénovation Complète</div>
                <h3 className="text-3xl md:text-4xl font-black mb-8 leading-tight">Montauban — Rue de la République</h3>
                
                <ul className="space-y-5 mb-10">
                  <li className="flex items-start">
                    <CheckCircle2 className="w-6 h-6 text-terre-cuite mr-4 shrink-0 mt-0.5" />
                    <span className="text-gray-300 text-lg"><strong className="text-white">Type de travaux :</strong> Réfection complète en tuiles canal, remplacement des chevrons abîmés, pose d'écran sous-toiture.</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle2 className="w-6 h-6 text-terre-cuite mr-4 shrink-0 mt-0.5" />
                    <span className="text-gray-300 text-lg"><strong className="text-white">Surface :</strong> 180 m²</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle2 className="w-6 h-6 text-terre-cuite mr-4 shrink-0 mt-0.5" />
                    <span className="text-gray-300 text-lg"><strong className="text-white">Durée :</strong> 3 semaines</span>
                  </li>
                </ul>
                
                <Link to="/devis-gratuit" className="bg-terre-cuite hover:bg-white hover:text-terre-cuite text-white text-center px-8 py-4 rounded-full font-black transition-colors w-full sm:w-auto self-start text-lg shadow-lg">
                  Je veux le même résultat
                </Link>
              </div>
            </div>
          </div>
        </div>
      </motion.section>

      {/* [TEMPLATE_LOGIC]: SECTION 10 - AIDES FINANCIERES
          Cette section redirige vers la page détaillée des aides.
          Chaque élément de la liste est un lien cliquable avec un effet de survol (hover)
          qui indique visuellement l'interactivité.
      */}
      <motion.section initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={fadeUp} className="min-h-screen flex items-center justify-center py-24 bg-terre-cuite text-white snap-start">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <div className="lg:w-1/2">
              <Link to="/aides-renovation-toiture" className="group block">
                <h2 className="text-4xl md:text-6xl font-black mb-8 leading-tight tracking-tight group-hover:text-gray-200 transition-colors flex items-center">
                  Financez jusqu'à 75% de vos travaux <ChevronRight className="w-10 h-10 ml-2 opacity-0 group-hover:opacity-100 transition-all transform -translate-x-4 group-hover:translate-x-0" />
                </h2>
              </Link>
              <p className="text-xl text-white/90 mb-10 font-medium leading-relaxed">
                Grâce à notre certification RGE (Reconnu Garant de l'Environnement), vos travaux d'isolation de toiture sont éligibles aux aides de l'État. Nous vous accompagnons dans le montage de vos dossiers.
              </p>
              <ul className="space-y-5 mb-12">
                <Link to="/aides-renovation-toiture#maprimerenov" className="flex items-center bg-white/10 p-4 rounded-2xl backdrop-blur-sm border border-white/10 hover:bg-white/20 hover:scale-[1.02] transition-all cursor-pointer group">
                  <CheckCircle2 className="w-7 h-7 mr-4 text-white group-hover:text-gray-200" />
                  <span className="font-bold text-lg flex-1">MaPrimeRénov'</span>
                  <ArrowRight className="w-5 h-5 opacity-0 group-hover:opacity-100 transition-opacity" />
                </Link>
                <Link to="/aides-renovation-toiture#cee" className="flex items-center bg-white/10 p-4 rounded-2xl backdrop-blur-sm border border-white/10 hover:bg-white/20 hover:scale-[1.02] transition-all cursor-pointer group">
                  <CheckCircle2 className="w-7 h-7 mr-4 text-white group-hover:text-gray-200" />
                  <span className="font-bold text-lg flex-1">Primes CEE (Certificats d'Économie d'Énergie)</span>
                  <ArrowRight className="w-5 h-5 opacity-0 group-hover:opacity-100 transition-opacity" />
                </Link>
                <Link to="/aides-renovation-toiture#eco-ptz" className="flex items-center bg-white/10 p-4 rounded-2xl backdrop-blur-sm border border-white/10 hover:bg-white/20 hover:scale-[1.02] transition-all cursor-pointer group">
                  <CheckCircle2 className="w-7 h-7 mr-4 text-white group-hover:text-gray-200" />
                  <span className="font-bold text-lg flex-1">Éco-PTZ & TVA réduite à 5,5%</span>
                  <ArrowRight className="w-5 h-5 opacity-0 group-hover:opacity-100 transition-opacity" />
                </Link>
              </ul>
            </div>
            <div className="lg:w-1/2 w-full">
              <div className="bg-white rounded-[2.5rem] p-10 text-ardoise shadow-2xl">
                <h3 className="text-3xl font-black mb-8 text-center">Demander un devis gratuit</h3>
                <form className="space-y-5">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-sm font-bold text-gray-700 mb-2 uppercase tracking-wider">Nom / Prénom *</label>
                      <input type="text" className="w-full border-2 border-gray-200 rounded-xl px-5 py-3 focus:ring-0 focus:border-terre-cuite outline-none transition-colors bg-gray-50 focus:bg-white" required />
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-gray-700 mb-2 uppercase tracking-wider">Téléphone *</label>
                      <input type="tel" className="w-full border-2 border-gray-200 rounded-xl px-5 py-3 focus:ring-0 focus:border-terre-cuite outline-none transition-colors bg-gray-50 focus:bg-white" required />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2 uppercase tracking-wider">Ville du chantier *</label>
                    <input type="text" className="w-full border-2 border-gray-200 rounded-xl px-5 py-3 focus:ring-0 focus:border-terre-cuite outline-none transition-colors bg-gray-50 focus:bg-white" required />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2 uppercase tracking-wider">Type de travaux</label>
                    <select className="w-full border-2 border-gray-200 rounded-xl px-5 py-3 focus:ring-0 focus:border-terre-cuite outline-none transition-colors bg-gray-50 focus:bg-white appearance-none">
                      <option>Rénovation complète</option>
                      <option>Réparation / Fuite</option>
                      <option>Démoussage / Entretien</option>
                      <option>Isolation toiture</option>
                      <option>Autre</option>
                    </select>
                  </div>
                  <button type="button" className="w-full bg-ardoise hover:bg-terre-cuite text-white font-black py-5 rounded-xl transition-colors text-xl shadow-lg mt-4">
                    Envoyer ma demande
                  </button>
                  <p className="text-sm text-gray-500 text-center mt-6 font-medium">Vos données sont sécurisées. Nous vous rappelons sous 24h ouvrées.</p>
                </form>
              </div>
            </div>
          </div>
        </div>
      </motion.section>
    </div>
  );
}
