import { useParams, Link, Navigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, ArrowRight, Shield, ChevronDown } from 'lucide-react';
import { useState } from 'react';

const realisationsData = {
  'toiture-zinc': {
    title: 'Toiture Zinc',
    img: 'https://images.unsplash.com/photo-1621252179027-94459d278660?q=80&w=2070',
    description: 'Le zinc est un matériau noble, moderne et extrêmement durable. Idéal pour les toitures à faible pente ou les architectures contemporaines.',
    benefits: [
      { title: 'Durée de vie exceptionnelle', desc: 'Le zinc peut durer jusqu\'à 100 ans sans perdre ses propriétés protectrices.' },
      { title: 'Zéro entretien requis', desc: 'Une fois posé, le zinc ne demande aucun nettoyage ou traitement particulier.' },
      { title: 'Esthétique moderne et épurée', desc: 'Son aspect lisse et sa patine naturelle s\'intègrent parfaitement aux designs contemporains.' },
      { title: 'Matériau léger', desc: 'Il ne surcharge pas la charpente, ce qui est idéal pour les rénovations.' },
      { title: '100% recyclable et écologique', desc: 'Le zinc est un matériau respectueux de l\'environnement, entièrement recyclable en fin de vie.' }
    ]
  },
  'charpente-traditionnelle': {
    title: 'Charpente Traditionnelle',
    img: 'https://images.unsplash.com/photo-1589939705384-5185137a7f0f?q=80&w=2070',
    description: 'La charpente traditionnelle est le cœur de votre toiture. Elle offre un cachet unique et permet l\'aménagement de combles habitables.',
    benefits: [
      { title: 'Esthétique authentique', desc: 'Les poutres apparentes apportent un charme indéniable et chaleureux à votre intérieur.' },
      { title: 'Création de combles aménageables', desc: 'Sa structure permet de dégager un bel espace de vie supplémentaire sous les toits.' },
      { title: 'Solidité à toute épreuve', desc: 'Conçue sur-mesure, elle résiste parfaitement aux intempéries et au poids de la couverture.' },
      { title: 'Adaptabilité aux toitures complexes', desc: 'Elle s\'adapte à toutes les formes de toits, même les plus atypiques.' },
      { title: 'Valorisation du patrimoine', desc: 'Une belle charpente traditionnelle augmente significativement la valeur de votre bien.' }
    ]
  },
  'tuiles-mecaniques': {
    title: 'Tuiles Mécaniques',
    img: 'https://images.unsplash.com/photo-1605810230434-7631ac76ec81?q=80&w=2070',
    description: 'Les tuiles mécaniques (ou à emboîtement) offrent un excellent rapport qualité/prix et une étanchéité parfaite grâce à leur système de fixation.',
    benefits: [
      { title: 'Excellent rapport qualité/prix', desc: 'C\'est l\'une des solutions de couverture les plus abordables du marché.' },
      { title: 'Pose rapide et économique', desc: 'Leur système d\'emboîtement permet une installation rapide, réduisant le coût de la main-d\'œuvre.' },
      { title: 'Étanchéité renforcée', desc: 'Les cannelures assurent un écoulement parfait de l\'eau et une grande résistance au vent.' },
      { title: 'Large choix esthétique', desc: 'Disponibles dans de nombreux coloris et formes pour s\'adapter à votre région.' },
      { title: 'Très bonne résistance', desc: 'Elles résistent bien au gel, aux UV et aux intempéries.' }
    ]
  },
  'renovation-ardoise': {
    title: 'Rénovation Ardoise',
    img: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=2070',
    description: 'L\'ardoise naturelle apporte une élégance intemporelle à votre demeure. C\'est un investissement sur le très long terme.',
    benefits: [
      { title: 'Élégance et cachet exceptionnel', desc: 'L\'ardoise donne un aspect noble et prestigieux à n\'importe quelle bâtisse.' },
      { title: 'Longévité record', desc: 'Une toiture en ardoise bien entretenue peut durer plus d\'un siècle.' },
      { title: 'Matériau naturel et écologique', desc: 'L\'ardoise est une roche naturelle extraite sans traitement chimique.' },
      { title: 'Excellente isolation', desc: 'Elle offre de très bonnes performances en termes d\'isolation thermique et phonique.' },
      { title: 'Couleur inaltérable', desc: 'Contrairement à d\'autres matériaux, l\'ardoise conserve sa couleur d\'origine au fil du temps.' }
    ]
  },
  'zinguerie-gouttieres': {
    title: 'Zinguerie & Gouttières',
    img: 'https://images.unsplash.com/photo-1518458028785-8fbcd101ebb9?q=80&w=2070',
    description: 'Une bonne zinguerie est cruciale pour l\'évacuation des eaux pluviales et l\'étanchéité de votre toiture (noues, solins, faîtages).',
    benefits: [
      { title: 'Protection optimale', desc: 'Elle empêche les infiltrations d\'eau au niveau des points singuliers de la toiture.' },
      { title: 'Évacuation efficace', desc: 'Les gouttières dirigent l\'eau de pluie loin des fondations et des façades.' },
      { title: 'Finitions sur-mesure', desc: 'Le zinc se travaille facilement pour s\'adapter parfaitement aux contours de votre toit.' },
      { title: 'Prévention de l\'humidité', desc: 'Une bonne zinguerie évite les problèmes de moisissures et de dégradation des murs.' },
      { title: 'Durabilité des matériaux', desc: 'Le zinc et le cuivre sont des métaux très résistants à la corrosion.' }
    ]
  },
  'toiture-vegetalisee': {
    title: 'Toiture Végétalisée',
    img: 'https://images.unsplash.com/photo-1463620910506-d0458143143e?q=80&w=2070',
    description: 'La toiture végétalisée est la solution écologique par excellence. Elle crée un écosystème tout en isolant parfaitement votre bâtiment.',
    benefits: [
      { title: 'Excellente isolation thermique', desc: 'Elle protège de la chaleur en été et conserve la chaleur en hiver.' },
      { title: 'Isolation phonique performante', desc: 'Le substrat et les plantes absorbent efficacement les bruits extérieurs.' },
      { title: 'Rétention des eaux pluviales', desc: 'Elle absorbe une grande partie de l\'eau de pluie, soulageant les réseaux d\'assainissement.' },
      { title: 'Amélioration de la qualité de l\'air', desc: 'Les plantes filtrent les polluants et produisent de l\'oxygène.' },
      { title: 'Intégration paysagère', desc: 'Elle favorise la biodiversité en milieu urbain et offre un aspect visuel très agréable.' }
    ]
  }
};

export default function RealisationDetail() {
  const { slug } = useParams<{ slug: string }>();
  const data = slug ? realisationsData[slug as keyof typeof realisationsData] : null;
  const [openBenefit, setOpenBenefit] = useState<number | null>(null);

  if (!data) {
    return <Navigate to="/realisations" replace />;
  }

  const fadeUp = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }
  };

  const slideInRight = {
    hidden: { opacity: 0, x: 50 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
  };

  return (
    <div className="flex flex-col overflow-hidden bg-blanc-casse">
      {/* HERO SECTION */}
      <section className="relative h-[60vh] min-h-[500px] flex items-center justify-center overflow-hidden bg-ardoise snap-start">
        <motion.div className="absolute inset-0 z-0">
          <img 
            src={data.img} 
            alt={data.title} 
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
              <Shield className="w-4 h-4 mr-2 text-terre-cuite" /> Savoir-faire spécifique
            </div>
            <h1 className="text-5xl md:text-7xl font-black text-white leading-[1.1] tracking-tight mb-6 drop-shadow-2xl">
              {data.title}
            </h1>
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
              <motion.h2 variants={fadeUp} className="text-3xl md:text-4xl font-black text-ardoise mb-6">L'intérêt de cette solution</motion.h2>
              <motion.p variants={fadeUp} className="text-lg text-gray-600 mb-8 leading-relaxed">
                {data.description}
              </motion.p>
              
              <motion.h3 variants={fadeUp} className="text-2xl font-bold text-ardoise mb-6 mt-12">Les avantages principaux :</motion.h3>
              <div className="space-y-4">
                {data.benefits.map((item, i) => (
                  <motion.div 
                    key={i} 
                    variants={slideInRight} 
                    className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 cursor-pointer hover:shadow-md transition-all"
                    onClick={() => setOpenBenefit(openBenefit === i ? null : i)}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center">
                        <CheckCircle2 className="w-6 h-6 text-terre-cuite mr-4 shrink-0" />
                        <span className="text-gray-800 font-medium text-lg">{item.title}</span>
                      </div>
                      <ChevronDown className={`w-5 h-5 text-gray-400 transition-transform duration-300 ${openBenefit === i ? 'rotate-180' : ''}`} />
                    </div>
                    <AnimatePresence>
                      {openBenefit === i && (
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
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* SIDEBAR CTA */}
            <motion.div 
              initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.8, delay: 0.2 }}
              className="lg:w-1/3"
            >
              <div className="bg-white rounded-[2rem] p-8 shadow-2xl border border-gray-100 sticky top-32">
                <h3 className="text-2xl font-black text-ardoise mb-4">Intéressé par cette réalisation ?</h3>
                <p className="text-gray-600 mb-8">Contactez-nous pour discuter de votre projet et obtenir une étude personnalisée.</p>
                
                <Link to="/devis-gratuit" className="flex items-center justify-center w-full bg-terre-cuite hover:bg-ardoise text-white px-6 py-4 rounded-xl font-bold transition-colors mb-4 shadow-lg text-lg">
                  Demander un devis <ArrowRight className="w-5 h-5 ml-2" />
                </Link>
                <Link to="/realisations" className="flex items-center justify-center w-full bg-blanc-casse text-ardoise hover:bg-gray-200 px-6 py-4 rounded-xl font-bold transition-colors text-lg">
                  Retour aux réalisations
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
