import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { MapContainer, TileLayer, Circle, Marker, Popup, useMap } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import { MapPin, Search, CheckCircle2, AlertCircle, Info } from 'lucide-react';

// Fix Leaflet default icon issue in React
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

const MONTAUBAN_COORDS: [number, number] = [44.0167, 1.35];
const RADIUS_KM = 50; // 50km radius covers Tarn-et-Garonne and borders

// Component to handle map center updates
function MapUpdater({ center }: { center: [number, number] }) {
  const map = useMap();
  useEffect(() => {
    map.setView(center, 9);
  }, [center, map]);
  return null;
}

export default function ZoneIntervention() {
  const [postalCode, setPostalCode] = useState('');
  const [searchResult, setSearchResult] = useState<{ status: 'success' | 'warning' | 'error' | null, message: string }>({ status: null, message: '' });

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const code = postalCode.trim();
    
    if (!/^\d{5}$/.test(code)) {
      setSearchResult({ status: 'error', message: 'Veuillez entrer un code postal valide à 5 chiffres.' });
      return;
    }

    const prefix = code.substring(0, 2);
    
    if (prefix === '82') {
      setSearchResult({ status: 'success', message: 'Excellente nouvelle ! Nous couvrons l\'intégralité du Tarn-et-Garonne (82).' });
    } else if (['46', '12', '81', '31', '32', '47'].includes(prefix)) {
      setSearchResult({ status: 'warning', message: 'Nous intervenons dans votre département limitrophe sous certaines conditions. Contactez-nous pour confirmer la faisabilité.' });
    } else {
      setSearchResult({ status: 'error', message: 'Votre secteur semble hors de notre zone d\'intervention principale. N\'hésitez pas à nous contacter pour une demande exceptionnelle.' });
    }
  };

  return (
    <div className="py-32 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 min-h-screen flex flex-col justify-center snap-start">
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-black text-ardoise mb-6 tracking-tight">Notre Zone d'Intervention</h1>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto font-medium">
          Basés à Montauban, nous intervenons dans tout le Tarn-et-Garonne (82) et les départements limitrophes pour vos travaux de toiture.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 max-w-6xl mx-auto w-full">
        
        {/* Left Column: Info & Search */}
        <div className="lg:col-span-1 space-y-8">
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
            <h3 className="text-2xl font-bold text-ardoise mb-6">Vérifiez votre éligibilité</h3>
            <form onSubmit={handleSearch} className="space-y-4">
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2 uppercase tracking-wider">Code Postal</label>
                <div className="relative">
                  <input 
                    type="text" 
                    value={postalCode}
                    onChange={(e) => setPostalCode(e.target.value)}
                    maxLength={5}
                    className="w-full border-2 border-gray-200 rounded-xl pl-12 pr-5 py-3 focus:ring-0 focus:border-terre-cuite outline-none transition-colors bg-gray-50 focus:bg-white" 
                    placeholder="Ex: 82000" 
                  />
                  <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                </div>
              </div>
              <button 
                type="submit" 
                className="w-full bg-terre-cuite hover:bg-ardoise text-white font-bold py-3 rounded-xl transition-colors shadow-md flex items-center justify-center"
              >
                Vérifier <Search className="w-4 h-4 ml-2" />
              </button>
            </form>

            {searchResult.status && (
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className={`mt-6 p-4 rounded-xl border ${
                  searchResult.status === 'success' ? 'bg-green-50 border-green-200 text-green-800' :
                  searchResult.status === 'warning' ? 'bg-orange-50 border-orange-200 text-orange-800' :
                  'bg-red-50 border-red-200 text-red-800'
                }`}
              >
                <div className="flex items-start">
                  {searchResult.status === 'success' && <CheckCircle2 className="w-5 h-5 mr-2 shrink-0 mt-0.5" />}
                  {searchResult.status === 'warning' && <AlertCircle className="w-5 h-5 mr-2 shrink-0 mt-0.5" />}
                  {searchResult.status === 'error' && <Info className="w-5 h-5 mr-2 shrink-0 mt-0.5" />}
                  <p className="text-sm font-medium leading-relaxed">{searchResult.message}</p>
                </div>
              </motion.div>
            )}
          </div>

          <div className="bg-blanc-casse p-8 rounded-2xl border border-gray-200">
            <h3 className="text-xl font-bold text-ardoise mb-4">Départements couverts</h3>
            <ul className="space-y-3">
              <li className="flex items-center text-gray-800 font-bold">
                <CheckCircle2 className="w-5 h-5 text-terre-cuite mr-3" /> Tarn-et-Garonne (82) - 100%
              </li>
              <li className="flex items-center text-gray-600">
                <CheckCircle2 className="w-5 h-5 text-gray-400 mr-3" /> Lot (46) - Sud
              </li>
              <li className="flex items-center text-gray-600">
                <CheckCircle2 className="w-5 h-5 text-gray-400 mr-3" /> Aveyron (12) - Ouest
              </li>
              <li className="flex items-center text-gray-600">
                <CheckCircle2 className="w-5 h-5 text-gray-400 mr-3" /> Tarn (81) - Nord-Ouest
              </li>
              <li className="flex items-center text-gray-600">
                <CheckCircle2 className="w-5 h-5 text-gray-400 mr-3" /> Haute-Garonne (31) - Nord
              </li>
              <li className="flex items-center text-gray-600">
                <CheckCircle2 className="w-5 h-5 text-gray-400 mr-3" /> Gers (32) - Est
              </li>
              <li className="flex items-center text-gray-600">
                <CheckCircle2 className="w-5 h-5 text-gray-400 mr-3" /> Lot-et-Garonne (47) - Est
              </li>
            </ul>
          </div>
        </div>

        {/* Right Column: Map */}
        <div className="lg:col-span-2 h-[500px] lg:h-auto min-h-[500px] rounded-2xl overflow-hidden shadow-xl border border-gray-200 relative z-0">
          <MapContainer 
            center={MONTAUBAN_COORDS} 
            zoom={9} 
            scrollWheelZoom={false} 
            className="w-full h-full"
          >
            <TileLayer
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
            <Circle 
              center={MONTAUBAN_COORDS} 
              pathOptions={{ fillColor: '#C35A28', color: '#C35A28', fillOpacity: 0.15, weight: 2 }} 
              radius={RADIUS_KM * 1000} 
            />
            <Marker position={MONTAUBAN_COORDS}>
              <Popup>
                <div className="text-center">
                  <strong className="text-ardoise block mb-1">Couvreur Montauban</strong>
                  <span className="text-gray-600 text-sm">Notre siège social</span>
                </div>
              </Popup>
            </Marker>
            <MapUpdater center={MONTAUBAN_COORDS} />
          </MapContainer>
        </div>
      </div>
    </div>
  );
}
