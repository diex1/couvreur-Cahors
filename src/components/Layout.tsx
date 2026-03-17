import { Outlet, Link, useLocation } from 'react-router-dom';
import { Phone, Menu, X, ShieldCheck, ArrowUp } from 'lucide-react';
import { useState, useEffect } from 'react';
import { motion, useScroll, useMotionValueEvent, AnimatePresence } from 'framer-motion';

export default function Layout() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { scrollY } = useScroll();
  const [isScrolled, setIsScrolled] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;
  const isServiceActive = () => location.pathname.includes('-montauban');

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname, location.hash]); // Added location.hash to trigger scroll on hash change if needed, though hash is mostly handled in AidesFinancieres

  useMotionValueEvent(scrollY, "change", (latest) => {
    setIsScrolled(latest > 50);
    setShowScrollTop(latest > 400);
  });

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-blanc-casse selection:bg-terre-cuite selection:text-white pb-20 md:pb-0">
      {/* TOP BAR */}
      <motion.div 
        initial={{ height: 'auto', opacity: 1 }}
        animate={{ height: isScrolled ? 0 : 'auto', opacity: isScrolled ? 0 : 1 }}
        className="bg-ardoise text-white px-4 text-sm hidden md:block overflow-hidden"
      >
        <div className="max-w-7xl mx-auto flex justify-between items-center py-2">
          <div className="flex items-center space-x-4">
            <span className="flex items-center"><ShieldCheck className="w-4 h-4 mr-1 text-terre-cuite" /> RGE Qualibat</span>
            <span className="flex items-center"><ShieldCheck className="w-4 h-4 mr-1 text-terre-cuite" /> Garantie Décennale</span>
          </div>
          <div className="font-medium tracking-wide">Intervention rapide dans le Tarn-et-Garonne (82) et environs</div>
        </div>
      </motion.div>

      {/* [TEMPLATE_LOGIC]: HEADER & NAVIGATION
          Ce Header est conçu pour être réutilisable.
          - Le logo est séparé pour être facilement remplaçable par une image.
          - La navigation contient des liens vers les pages principales.
          - Le comportement "sticky" change l'apparence au scroll (isScrolled).
      */}
      <header className={`fixed z-50 transition-all duration-500 ease-out w-full ${isScrolled ? 'top-4 px-4' : 'top-0 md:top-9 px-0'}`}>
        <div className={`mx-auto transition-all duration-500 ease-out ${isScrolled ? 'max-w-5xl bg-white/90 backdrop-blur-xl shadow-[0_8px_30px_rgb(0,0,0,0.12)] border border-white/50 rounded-full px-6 py-3' : 'max-w-7xl bg-transparent px-4 sm:px-6 lg:px-8 py-4'}`}>
          <div className="flex justify-between items-center">
            {/* [TEMPLATE_LOGIC]: SECTION LOGO (HEADER)
                Pour remplacer ce texte par un vrai logo image :
                1. Supprimez la balise <span> contenant le texte.
                2. Décommentez et utilisez la balise <img> ci-dessous avec le chemin de votre logo.
                Exemple : <img src="/logo-couvreur.png" alt="Logo de l'entreprise" className="h-10 w-auto object-contain" />
            */}
            <Link to="/" className="flex items-center group logo-container" aria-label="Retour à l'accueil">
              <span className={`text-2xl font-black tracking-tighter transition-colors ${isScrolled ? 'text-ardoise' : 'text-white'}`}>
                Couvreur<span className="text-terre-cuite">Montauban</span>
              </span>
            </Link>

            <nav className="hidden md:flex items-center space-x-8">
              <Link to="/" className={`font-semibold text-sm uppercase tracking-wide transition-colors ${isActive('/') ? 'text-terre-cuite' : isScrolled ? 'text-ardoise hover:text-terre-cuite' : 'text-white hover:text-gray-200'}`}>Accueil</Link>
              <div className="relative group">
                <button className={`font-semibold text-sm uppercase tracking-wide transition-colors flex items-center py-2 ${isServiceActive() ? 'text-terre-cuite' : isScrolled ? 'text-ardoise hover:text-terre-cuite' : 'text-white hover:text-gray-200'}`}>
                  Services
                </button>
                <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-64 bg-white/90 backdrop-blur-xl shadow-2xl rounded-2xl py-3 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 border border-gray-100 transform origin-top scale-95 group-hover:scale-100">
                  <Link to="/renovation-toiture-montauban" className={`block px-5 py-2.5 hover:bg-blanc-casse font-medium transition-colors ${isActive('/renovation-toiture-montauban') ? 'text-terre-cuite' : 'text-ardoise hover:text-terre-cuite'}`}>Rénovation toiture</Link>
                  <Link to="/charpente-montauban" className={`block px-5 py-2.5 hover:bg-blanc-casse font-medium transition-colors ${isActive('/charpente-montauban') ? 'text-terre-cuite' : 'text-ardoise hover:text-terre-cuite'}`}>Charpente</Link>
                  <Link to="/zinguerie-montauban" className={`block px-5 py-2.5 hover:bg-blanc-casse font-medium transition-colors ${isActive('/zinguerie-montauban') ? 'text-terre-cuite' : 'text-ardoise hover:text-terre-cuite'}`}>Zinguerie</Link>
                  <div className="h-px bg-gray-100 my-2 mx-4"></div>
                  <Link to="/urgence-fuite-toiture-montauban" className={`block px-5 py-2.5 hover:bg-urgence/10 font-bold transition-colors ${isActive('/urgence-fuite-toiture-montauban') ? 'text-urgence' : 'text-urgence'}`}>Urgence Fuite 24/7</Link>
                </div>
              </div>
              <Link to="/realisations" className={`font-semibold text-sm uppercase tracking-wide transition-colors ${isActive('/realisations') ? 'text-terre-cuite' : isScrolled ? 'text-ardoise hover:text-terre-cuite' : 'text-white hover:text-gray-200'}`}>Réalisations</Link>
              <Link to="/aides-renovation-toiture" className={`font-semibold text-sm uppercase tracking-wide transition-colors ${isActive('/aides-renovation-toiture') ? 'text-terre-cuite' : isScrolled ? 'text-ardoise hover:text-terre-cuite' : 'text-white hover:text-gray-200'}`}>Aides</Link>
            </nav>

            <div className="hidden md:flex items-center space-x-4">
              <a href="tel:0600000000" className={`flex items-center font-bold transition-colors group ${isScrolled ? 'text-ardoise hover:text-terre-cuite' : 'text-white hover:text-gray-200'}`}>
                <div className={`p-2 rounded-full mr-2 transition-colors ${isScrolled ? 'bg-blanc-casse group-hover:bg-terre-cuite/10' : 'bg-white/20 group-hover:bg-white/30'}`}>
                  <Phone className="w-4 h-4 text-terre-cuite" />
                </div>
                06 00 00 00 00
              </a>
              <Link to="/devis-gratuit" className={`px-6 py-2.5 rounded-full font-bold transition-all duration-300 shadow-lg hover:-translate-y-0.5 ${isScrolled ? 'bg-ardoise hover:bg-terre-cuite text-white' : 'bg-white text-ardoise hover:bg-terre-cuite hover:text-white'}`}>
                Devis Gratuit
              </Link>
            </div>

            <button 
              className={`md:hidden p-2 rounded-full ${isScrolled ? 'text-ardoise bg-blanc-casse' : 'text-white bg-white/20'}`}
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {isMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="md:hidden absolute top-full left-4 right-4 mt-2 bg-white/95 backdrop-blur-xl shadow-2xl rounded-2xl border border-gray-100 overflow-hidden"
            >
              <div className="px-4 py-6 space-y-2 flex flex-col">
                <Link to="/" className={`text-lg font-bold px-4 py-3 rounded-xl hover:bg-blanc-casse transition-colors ${isActive('/') ? 'text-terre-cuite bg-blanc-casse' : 'text-ardoise hover:text-terre-cuite'}`} onClick={() => setIsMenuOpen(false)}>Accueil</Link>
                <Link to="/renovation-toiture-montauban" className={`text-lg font-bold px-4 py-3 rounded-xl hover:bg-blanc-casse transition-colors ${isActive('/renovation-toiture-montauban') ? 'text-terre-cuite bg-blanc-casse' : 'text-ardoise hover:text-terre-cuite'}`} onClick={() => setIsMenuOpen(false)}>Rénovation toiture</Link>
                <Link to="/urgence-fuite-toiture-montauban" className="text-lg font-black text-urgence bg-urgence/5 px-4 py-3 rounded-xl" onClick={() => setIsMenuOpen(false)}>Urgence Fuite 24/7</Link>
                <Link to="/realisations" className={`text-lg font-bold px-4 py-3 rounded-xl hover:bg-blanc-casse transition-colors ${isActive('/realisations') ? 'text-terre-cuite bg-blanc-casse' : 'text-ardoise hover:text-terre-cuite'}`} onClick={() => setIsMenuOpen(false)}>Réalisations</Link>
                <div className="pt-4 mt-2 border-t border-gray-100">
                  <Link to="/devis-gratuit" className="flex justify-center bg-terre-cuite text-white px-4 py-4 rounded-xl font-bold text-lg shadow-lg" onClick={() => setIsMenuOpen(false)}>
                    Demander un devis
                  </Link>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <main className="flex-grow">
        <Outlet />
      </main>

      {/* [TEMPLATE_LOGIC]: FOOTER
          Le footer contient les informations de l'entreprise, les liens utiles et le logo.
          Il est structuré en grille (grid) pour être responsive.
      */}
      <footer className="bg-ardoise text-white pt-20 pb-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
            <div className="col-span-1 md:col-span-1">
              {/* [TEMPLATE_LOGIC]: SECTION LOGO (FOOTER)
                  Même logique que pour le header. Remplacez le span par une image.
                  Exemple : <img src="/logo-couvreur-blanc.png" alt="Logo" className="h-12 w-auto mb-6 object-contain" />
              */}
              <div className="logo-container mb-6 block">
                <span className="text-3xl font-black tracking-tighter">
                  Couvreur<span className="text-terre-cuite">Montauban</span>
                </span>
              </div>
              <p className="text-gray-400 mb-8 leading-relaxed">
                L'excellence artisanale pour votre toiture. Expertise, qualité et réactivité dans tout le département du Tarn-et-Garonne.
              </p>
              <div className="flex items-center space-x-4">
                <div className="bg-white/10 backdrop-blur-sm px-4 py-2 rounded-lg border border-white/10">
                  <span className="text-white font-bold text-sm flex items-center"><ShieldCheck className="w-4 h-4 mr-2 text-terre-cuite" /> RGE QUALIBAT</span>
                </div>
              </div>
            </div>
            
            <div>
              <h3 className="text-lg font-bold mb-6 text-white uppercase tracking-wider text-sm">Nos Services</h3>
              <ul className="space-y-4 text-gray-400">
                <li><Link to="/renovation-toiture-montauban" className="hover:text-white transition-colors flex items-center"><span className="w-1.5 h-1.5 bg-terre-cuite rounded-full mr-2"></span>Rénovation toiture</Link></li>
                <li><Link to="/charpente-montauban" className="hover:text-white transition-colors flex items-center"><span className="w-1.5 h-1.5 bg-terre-cuite rounded-full mr-2"></span>Charpente</Link></li>
                <li><Link to="/zinguerie-montauban" className="hover:text-white transition-colors flex items-center"><span className="w-1.5 h-1.5 bg-terre-cuite rounded-full mr-2"></span>Zinguerie</Link></li>
                <li><Link to="/isolation-toiture-montauban" className="hover:text-white transition-colors flex items-center"><span className="w-1.5 h-1.5 bg-terre-cuite rounded-full mr-2"></span>Isolation toiture</Link></li>
              </ul>
            </div>

            <div>
              <h3 className="text-lg font-bold mb-6 text-white uppercase tracking-wider text-sm">Informations</h3>
              <ul className="space-y-4 text-gray-400">
                <li><Link to="/realisations" className="hover:text-white transition-colors">Nos réalisations</Link></li>
                <li><Link to="/aides-renovation-toiture" className="hover:text-white transition-colors">Aides financières</Link></li>
                <li><Link to="/zone-intervention" className="hover:text-white transition-colors">Zone d'intervention</Link></li>
                <li><Link to="/mentions-legales" className="hover:text-white transition-colors">Mentions légales</Link></li>
              </ul>
            </div>

            <div>
              <h3 className="text-lg font-bold mb-6 text-white uppercase tracking-wider text-sm">Contact</h3>
              <ul className="space-y-6 text-gray-400">
                <li className="flex items-start">
                  <div className="bg-white/10 p-3 rounded-full mr-4">
                    <Phone className="w-5 h-5 text-terre-cuite" />
                  </div>
                  <div>
                    <a href="tel:0600000000" className="text-2xl font-black text-white hover:text-terre-cuite transition-colors block mb-1">06 00 00 00 00</a>
                    <span className="text-sm text-terre-cuite font-medium uppercase tracking-wide">Urgence 7j/7</span>
                  </div>
                </li>
                <li>
                  <Link to="/devis-gratuit" className="inline-block bg-terre-cuite hover:bg-white hover:text-terre-cuite text-white px-8 py-4 rounded-full font-bold transition-all duration-300 shadow-lg">
                    Demander un devis
                  </Link>
                </li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center text-gray-500 text-sm">
            <p>&copy; {new Date().getFullYear()} Couvreur Montauban. Tous droits réservés.</p>
            <p className="mt-2 md:mt-0">Propulsé par Local Booster</p>
          </div>
        </div>
      </footer>

      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white/90 backdrop-blur-xl border-t border-gray-200 p-3 z-50 flex gap-3 pb-safe">
        <a href="tel:0600000000" className="flex-1 bg-ardoise text-white flex items-center justify-center py-3.5 rounded-xl font-bold shadow-md">
          <Phone className="w-5 h-5 mr-2" />
          Appeler
        </a>
        <Link to="/devis-gratuit" className="flex-1 bg-terre-cuite text-white flex items-center justify-center py-3.5 rounded-xl font-bold shadow-md">
          Devis
        </Link>
      </div>

      {/* Scroll to Top Button */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.5, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.5, y: 20 }}
            onClick={scrollToTop}
            className="fixed bottom-24 md:bottom-8 right-4 md:right-8 z-50 bg-terre-cuite text-white p-3 rounded-full shadow-2xl hover:bg-ardoise transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-terre-cuite"
            aria-label="Retour en haut"
          >
            <ArrowUp className="w-6 h-6" />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}
