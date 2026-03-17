import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import BeforeAfterSlider from '../components/BeforeAfterSlider';
import { ArrowRight, CheckCircle2 } from 'lucide-react';

export default function Realisations() {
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
            src="https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=2070&auto=format&fit=crop" 
            alt="Nos réalisations" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-ardoise/70 mix-blend-multiply"></div>
        </motion.div>
        
        <div className="relative z-10 text-center pt-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}
            className="text-5xl md:text-7xl font-black text-white mb-6 tracking-tight drop-shadow-2xl"
          >
            Nos <span className="text-transparent bg-clip-text bg-gradient-to-r from-terre-cuite to-orange-400">Réalisations</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.1 }}
            className="text-xl text-gray-200 max-w-3xl mx-auto font-medium drop-shadow-md"
          >
            Découvrez la transformation de toitures abîmées en couvertures durables et esthétiques dans le Tarn-et-Garonne et ses environs.
          </motion.p>
        </div>
      </section>

      {/* FEATURED PROJECT */}
      <motion.section 
        initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={fadeUp}
        className="min-h-screen py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full flex items-center justify-center snap-start"
      >
        <div className="bg-white rounded-[2.5rem] overflow-hidden shadow-2xl border border-gray-100">
          <div className="grid grid-cols-1 lg:grid-cols-2">
            <div className="relative h-96 lg:h-auto">
              <BeforeAfterSlider 
                before="https://images.unsplash.com/photo-1518458028785-8fbcd101ebb9?q=80&w=800&auto=format&fit=crop&grayscale=true"
                after="https://images.unsplash.com/photo-1632759145351-1d592919f522?q=80&w=800&auto=format&fit=crop"
              />
            </div>
            <div className="p-10 md:p-16 flex flex-col justify-center">
              <div className="inline-block bg-terre-cuite/10 px-4 py-1.5 rounded-full text-sm font-bold text-terre-cuite mb-6 w-max uppercase tracking-wider">Projet à la Une</div>
              <h3 className="text-3xl md:text-4xl font-black mb-8 leading-tight text-ardoise">Rénovation Complète - Montauban</h3>
              
              <ul className="space-y-5 mb-10">
                <li className="flex items-start">
                  <CheckCircle2 className="w-6 h-6 text-terre-cuite mr-4 shrink-0 mt-0.5" />
                  <span className="text-gray-600 text-lg"><strong className="text-ardoise">Type de travaux :</strong> Réfection complète en tuiles canal, remplacement des chevrons abîmés, pose d'écran sous-toiture.</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle2 className="w-6 h-6 text-terre-cuite mr-4 shrink-0 mt-0.5" />
                  <span className="text-gray-600 text-lg"><strong className="text-ardoise">Surface :</strong> 180 m²</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle2 className="w-6 h-6 text-terre-cuite mr-4 shrink-0 mt-0.5" />
                  <span className="text-gray-600 text-lg"><strong className="text-ardoise">Durée :</strong> 3 semaines</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </motion.section>

      {/* GALLERY GRID */}
      <section className="min-h-screen py-24 bg-ardoise flex items-center justify-center snap-start">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16">
            <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="max-w-2xl">
              <h2 className="text-4xl md:text-5xl font-black text-white mb-6">Toutes nos réalisations</h2>
              <p className="text-xl text-gray-400">Découvrez la diversité de notre savoir-faire à travers nos chantiers récents dans le Tarn-et-Garonne.</p>
            </motion.div>
            <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="mt-8 md:mt-0">
              <Link to="/devis-gratuit" className="inline-flex items-center bg-terre-cuite hover:bg-white text-white hover:text-ardoise font-bold py-4 px-8 rounded-xl transition-all shadow-lg hover:shadow-xl">
                Réaliser un devis gratuit
                <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
            </motion.div>
          </div>
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { title: "Toiture Zinc", loc: "Figeac", slug: "toiture-zinc", img: "https://images.unsplash.com/photo-1621252179027-94459d278660?q=80&w=800" },
              { title: "Charpente Traditionnelle", loc: "Gourdon", slug: "charpente-traditionnelle", img: "https://images.unsplash.com/photo-1589939705384-5185137a7f0f?q=80&w=800" },
              { title: "Tuiles Mécaniques", loc: "Souillac", slug: "tuiles-mecaniques", img: "https://images.unsplash.com/photo-1605810230434-7631ac76ec81?q=80&w=800" },
              { title: "Rénovation Ardoise", loc: "Gramat", slug: "renovation-ardoise", img: "https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=800" },
              { title: "Zinguerie & Gouttières", loc: "Montauban", slug: "zinguerie-gouttieres", img: "https://images.unsplash.com/photo-1518458028785-8fbcd101ebb9?q=80&w=800" },
              { title: "Toiture Végétalisée", loc: "Caussade", slug: "toiture-vegetalisee", img: "https://images.unsplash.com/photo-1463620910506-d0458143143e?q=80&w=800" }
            ].map((item, i) => (
              <motion.div key={i} variants={fadeUp}>
                <Link to={`/realisation/${item.slug}`} className="group relative h-80 rounded-3xl overflow-hidden cursor-pointer block">
                  <img src={item.img} alt={item.title} loading="lazy" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" referrerPolicy="no-referrer" />
                  <div className="absolute inset-0 bg-gradient-to-t from-ardoise/90 via-ardoise/20 to-transparent flex flex-col justify-end p-8 opacity-90 group-hover:opacity-100 transition-opacity">
                    <span className="text-terre-cuite font-bold text-sm uppercase tracking-wider mb-2">{item.loc}</span>
                    <h3 className="text-white font-black text-2xl">{item.title}</h3>
                  </div>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
    </div>
  );
}
