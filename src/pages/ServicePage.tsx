import { useParams, Link } from 'react-router-dom';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { CheckCircle2, Phone, ArrowRight, Shield, ChevronDown } from 'lucide-react';
import { useState } from 'react';

export default function ServicePage({ title }: { title: string }) {
  const { scrollY } = useScroll();
  const heroY = useTransform(scrollY, [0, 500], [0, 200]);
  const heroOpacity = useTransform(scrollY, [0, 400], [1, 0]);

  const [openFeature, setOpenFeature] = useState<number | null>(null);
  const [openAvantage, setOpenAvantage] = useState<number | null>(null);

  const fadeUp = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
  };

  // Dynamic image based on title
  const getHeroImage = () => {
    if (title.toLowerCase().includes('rénovation')) return "https://images.unsplash.com/photo-1628744448840-55bdb2497bd4?q=80&w=2070";
    if (title.toLowerCase().includes('charpente')) return "https://images.unsplash.com/photo-1589939705384-5185137a7f0f?q=80&w=2070";
    if (title.toLowerCase().includes('zinguerie')) return "https://images.unsplash.com/photo-1518458028785-8fbcd101ebb9?q=80&w=2070";
    if (title.toLowerCase().includes('isolation')) return "https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=2070";
    return "https://images.unsplash.com/photo-1632759145351-1d592919f522?q=80&w=2070";
  };

  const getAvantages = () => {
    if (title.toLowerCase().includes('rénovation')) return [
      { title: "Valorisation de votre bien", desc: "Une toiture neuve augmente significativement la valeur de votre maison sur le marché immobilier." },
      { title: "Économies d'énergie", desc: "En refaisant l'étanchéité, vous limitez les déperditions thermiques et réduisez vos factures de chauffage." },
      { title: "Tranquillité d'esprit", desc: "Vous êtes à l'abri des fuites et des infiltrations pour de nombreuses années." }
    ];
    if (title.toLowerCase().includes('charpente')) return [
      { title: "Solidité structurelle", desc: "Une charpente saine garantit la stabilité de l'ensemble de votre toiture face aux intempéries." },
      { title: "Aménagement des combles", desc: "Une modification de charpente peut vous permettre de gagner de précieux mètres carrés habitables." },
      { title: "Traitement préventif", desc: "Nos interventions incluent souvent un traitement contre les insectes xylophages pour pérenniser le bois." }
    ];
    if (title.toLowerCase().includes('zinguerie') || title.toLowerCase().includes('gouttière')) return [
      { title: "Évacuation optimale", desc: "Des gouttières bien posées évitent la stagnation de l'eau et protègent vos façades des ruissellements." },
      { title: "Étanchéité parfaite", desc: "Les solins et abergements en zinc assurent une jonction étanche entre la toiture et les murs ou cheminées." },
      { title: "Longévité exceptionnelle", desc: "Le zinc est un matériau très résistant à la corrosion qui ne nécessite quasiment aucun entretien." }
    ];
    if (title.toLowerCase().includes('isolation')) return [
      { title: "Confort thermique", desc: "Fini les combles glacials en hiver et étouffants en été, vous profitez d'une température agréable toute l'année." },
      { title: "Réduction des factures", desc: "La toiture représente jusqu'à 30% des déperditions de chaleur ; l'isoler est l'investissement le plus rentable." },
      { title: "Aides financières", desc: "Ces travaux sont éligibles à de nombreuses aides de l'État (MaPrimeRénov', CEE, etc.) qui réduisent le coût." }
    ];
    // Default
    return [
      { title: "Protection durable", desc: "Nous utilisons des matériaux de haute qualité pour garantir la pérennité de votre installation." },
      { title: "Esthétique soignée", desc: "Nos finitions sont réalisées avec le plus grand soin pour valoriser l'aspect extérieur de votre maison." },
      { title: "Intervention rapide", desc: "Nos équipes sont réactives et interviennent dans les meilleurs délais pour sécuriser votre toiture." }
    ];
  };

  const avantages = getAvantages();

  return (
    <div className="flex flex-col overflow-hidden bg-blanc-casse">
      {/* HERO SECTION */}
      <section className="relative h-screen min-h-[500px] flex items-center justify-center overflow-hidden bg-ardoise snap-start">
        <motion.div style={{ y: heroY, opacity: heroOpacity }} className="absolute inset-0 z-0">
          <img 
            src={getHeroImage()} 
            alt={title} 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-ardoise/70 mix-blend-multiply"></div>
        </motion.div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full text-center pt-20">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-4xl mx-auto flex flex-col items-center"
          >
            <div className="inline-flex items-center bg-white/10 backdrop-blur-md border border-white/20 text-white px-5 py-2 rounded-full text-sm font-bold mb-6 shadow-xl">
              <Shield className="w-4 h-4 mr-2 text-terre-cuite" /> Expertise Locale
            </div>
            <h1 className="text-5xl md:text-7xl font-black text-white leading-[1.1] tracking-tight mb-6 drop-shadow-2xl">
              {title} à <span className="text-transparent bg-clip-text bg-gradient-to-r from-terre-cuite to-orange-400">Montauban</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-200 font-medium max-w-2xl drop-shadow-md">
              Des solutions durables et esthétiques pour protéger votre patrimoine.
            </p>
          </motion.div>
        </div>
      </section>

      {/* CONTENT SECTION */}
      <section className="min-h-screen py-24 flex items-center justify-center snap-start">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="flex flex-col lg:flex-row gap-16">
            <motion.div 
              initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={staggerContainer}
              className="lg:w-2/3"
            >
              <motion.h2 variants={fadeUp} className="text-3xl md:text-4xl font-black text-ardoise mb-6">Notre Approche</motion.h2>
              <motion.p variants={fadeUp} className="text-lg text-gray-600 mb-8 leading-relaxed">
                Chaque projet de {title.toLowerCase()} est unique. Nous commençons par un diagnostic complet de votre toiture pour vous proposer la solution la plus adaptée, tant sur le plan technique qu'esthétique. Nos artisans qualifiés interviennent avec précision et respectent les normes en vigueur.
              </motion.p>
              
              <motion.h3 variants={fadeUp} className="text-2xl font-bold text-ardoise mb-6 mt-12">Les avantages de cette solution</motion.h3>
              <div className="space-y-4 mb-12">
                {avantages.map((avantage, i) => (
                  <motion.button 
                    key={i} 
                    variants={fadeUp} 
                    className="w-full text-left bg-white p-4 rounded-2xl shadow-sm border border-gray-100 cursor-pointer hover:shadow-md transition-all focus:outline-none focus:ring-2 focus:ring-terre-cuite focus:border-transparent"
                    onClick={() => setOpenAvantage(openAvantage === i ? null : i)}
                    aria-expanded={openAvantage === i}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center">
                        <CheckCircle2 className="w-6 h-6 text-terre-cuite mr-4 shrink-0" />
                        <span className="text-gray-800 font-medium text-lg">{avantage.title}</span>
                      </div>
                      <ChevronDown className={`w-5 h-5 text-gray-400 transition-transform duration-300 ${openAvantage === i ? 'rotate-180' : ''}`} />
                    </div>
                    <AnimatePresence>
                      {openAvantage === i && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          className="overflow-hidden"
                        >
                          <p className="text-gray-600 mt-4 ml-10 leading-relaxed">{avantage.desc}</p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.button>
                ))}
              </div>
              
              <motion.h3 variants={fadeUp} className="text-2xl font-bold text-ardoise mb-6 mt-12">Pourquoi nous choisir ?</motion.h3>
              <div className="space-y-4">
                {[
                  { title: "Diagnostic gratuit et détaillé", desc: "Avant toute intervention, nous réalisons une inspection complète de votre toiture pour identifier précisément les problèmes et vous proposer la solution la plus adaptée sans frais cachés." },
                  { title: "Matériaux de première qualité", desc: "Nous sélectionnons rigoureusement nos matériaux (tuiles, ardoises, zinc, isolants) auprès des meilleurs fournisseurs pour garantir la longévité et l'esthétique de votre couverture." },
                  { title: "Garantie décennale sur tous nos travaux", desc: "Votre tranquillité d'esprit est primordiale. L'ensemble de nos réalisations est couvert par une assurance décennale, vous protégeant contre tout vice de construction pendant 10 ans." },
                  { title: "Respect strict des délais annoncés", desc: "Nous nous engageons sur un planning précis dès la signature du devis et mettons tout en œuvre pour livrer votre chantier dans les temps impartis." },
                  { title: "Chantier propre et sécurisé", desc: "Nos équipes veillent à maintenir un environnement de travail propre et sécurisé tout au long de l'intervention, et procèdent à un nettoyage complet en fin de chantier." }
                ].map((item, i) => (
                  <motion.button 
                    key={i} 
                    variants={fadeUp} 
                    className="w-full text-left bg-white p-4 rounded-2xl shadow-sm border border-gray-100 cursor-pointer hover:shadow-md transition-all focus:outline-none focus:ring-2 focus:ring-terre-cuite focus:border-transparent"
                    onClick={() => setOpenFeature(openFeature === i ? null : i)}
                    aria-expanded={openFeature === i}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center">
                        <CheckCircle2 className="w-6 h-6 text-terre-cuite mr-4 shrink-0" />
                        <span className="text-gray-800 font-medium text-lg">{item.title}</span>
                      </div>
                      <ChevronDown className={`w-5 h-5 text-gray-400 transition-transform duration-300 ${openFeature === i ? 'rotate-180' : ''}`} />
                    </div>
                    <AnimatePresence>
                      {openFeature === i && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          className="overflow-hidden"
                        >
                          <p className="text-gray-600 mt-4 ml-10 leading-relaxed">{item.desc}</p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.button>
                ))}
              </div>
            </motion.div>

            {/* SIDEBAR CTA */}
            <motion.div 
              initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.8, delay: 0.2 }}
              className="lg:w-1/3"
            >
              <div className="bg-white rounded-[2rem] p-8 shadow-2xl border border-gray-100 sticky top-32">
                <h3 className="text-2xl font-black text-ardoise mb-4">Besoin d'un devis ?</h3>
                <p className="text-gray-600 mb-8">Contactez-nous dès aujourd'hui pour une estimation gratuite et détaillée de votre projet de {title.toLowerCase()}.</p>
                
                <a href="tel:0600000000" className="flex items-center justify-center w-full bg-ardoise hover:bg-terre-cuite text-white px-6 py-4 rounded-xl font-bold transition-colors mb-4 shadow-lg text-lg">
                  <Phone className="w-5 h-5 mr-3" />
                  06 00 00 00 00
                </a>
                <Link to="/devis-gratuit" className="flex items-center justify-center w-full bg-blanc-casse text-ardoise hover:bg-gray-200 px-6 py-4 rounded-xl font-bold transition-colors text-lg">
                  Demande en ligne <ArrowRight className="w-5 h-5 ml-2" />
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
