import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import ServicePage from './pages/ServicePage';
import Realisations from './pages/Realisations';
import RealisationDetail from './pages/RealisationDetail';
import AidesFinancieres from './pages/AidesFinancieres';
import ZoneIntervention from './pages/ZoneIntervention';
import Contact from './pages/Contact';
import MentionsLegales from './pages/MentionsLegales';
import NotFound from './pages/NotFound';

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="couverture-neuve-montauban" element={<ServicePage title="Couverture neuve" />} />
          <Route path="renovation-toiture-montauban" element={<ServicePage title="Rénovation toiture" />} />
          <Route path="charpente-montauban" element={<ServicePage title="Charpente" />} />
          <Route path="zinguerie-montauban" element={<ServicePage title="Zinguerie" />} />
          <Route path="isolation-toiture-montauban" element={<ServicePage title="Isolation toiture" />} />
          <Route path="demoussage-toiture-montauban" element={<ServicePage title="Démoussage" />} />
          <Route path="fenetre-de-toit-montauban" element={<ServicePage title="Fenêtres de toit" />} />
          <Route path="urgence-fuite-toiture-montauban" element={<ServicePage title="Urgence fuite" />} />
          
          <Route path="realisations" element={<Realisations />} />
          <Route path="realisation/:slug" element={<RealisationDetail />} />
          <Route path="aides-renovation-toiture" element={<AidesFinancieres />} />
          <Route path="zone-intervention" element={<ZoneIntervention />} />
          <Route path="devis-gratuit" element={<Contact />} />
          <Route path="mentions-legales" element={<MentionsLegales />} />
          
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </Router>
  );
}
