import { Link } from 'react-router-dom';
import { Home, ArrowLeft } from 'lucide-react';
import { motion } from 'framer-motion';

export default function NotFound() {
  return (
    <div className="min-h-[80vh] flex flex-col items-center justify-center px-4 text-center bg-blanc-casse">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="max-w-md"
      >
        <h1 className="text-9xl font-black text-terre-cuite mb-4">404</h1>
        <h2 className="text-3xl font-bold text-ardoise mb-6">Page introuvable</h2>
        <p className="text-gray-600 mb-8 text-lg">
          Oups ! La page que vous recherchez semble avoir disparu ou n'a jamais existé.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button 
            onClick={() => window.history.back()}
            className="flex items-center justify-center px-6 py-3 bg-white text-ardoise border border-gray-200 rounded-xl font-bold hover:bg-gray-50 transition-colors shadow-sm"
          >
            <ArrowLeft className="w-5 h-5 mr-2" />
            Retour
          </button>
          <Link 
            to="/" 
            className="flex items-center justify-center px-6 py-3 bg-terre-cuite text-white rounded-xl font-bold hover:bg-ardoise transition-colors shadow-md"
          >
            <Home className="w-5 h-5 mr-2" />
            Accueil
          </Link>
        </div>
      </motion.div>
    </div>
  );
}
