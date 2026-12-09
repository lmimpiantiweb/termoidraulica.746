import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import { HelmetProvider } from 'react-helmet-async';
import { MotionConfig } from 'framer-motion';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import MobileCallBar from './components/MobileCallBar';
import Home from './pages/Home';
import Services from './pages/Services';
import Quote from './pages/Quote';
import Contact from './pages/Contact';
import Privacy from './pages/Privacy';
import NotFound from './pages/NotFound';
import Emergency from './pages/Emergency';
import Zones from './pages/Zones';

// A ogni cambio pagina torna in cima; se il link ha un'ancora (es. /servizi#climatizzazione) scorre a quella sezione.
const ScrollToTop = () => {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const el = document.getElementById(decodeURIComponent(hash.slice(1)));
      if (el) {
        el.scrollIntoView();
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);
  return null;
}

// Layout e pagine, senza router: usato sia nel browser (App) sia nel prerendering (entry-server).
export function AppContent() {
  return (
    // reducedMotion="user": se il dispositivo chiede meno animazioni, framer-motion le disattiva.
    <MotionConfig reducedMotion="user">
    {/* pb-16 su mobile lascia spazio alla barra fissa Chiama/WhatsApp */}
    <div className="min-h-screen flex flex-col bg-ivory text-primary pb-16 md:pb-0">
      <ScrollToTop />
      <Navbar />
      <main className="flex-grow">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/servizi" element={<Services />} />
          <Route path="/preventivo" element={<Quote />} />
          <Route path="/contatti" element={<Contact />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="/pronto-intervento-idraulico-torino" element={<Emergency />} />
          <Route path="/zone-servite" element={<Zones />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
      <MobileCallBar />
    </div>
    </MotionConfig>
  );
}

function App() {
  return (
    <HelmetProvider>
      <Router>
        <AppContent />
      </Router>
    </HelmetProvider>
  );
}

export default App;
