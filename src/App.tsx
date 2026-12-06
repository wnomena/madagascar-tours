import  {  useEffect, useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Tours from './components/Tours';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Footer from './components/Footer';
import TourDetail from './components/TourDetail';
import type { Circui_Model } from '../personnalised_model/database_models';
import { _Axios } from '../personnalised_model/fetch_class';



function App() {
  const [selectedTour, setSelectedTour] = useState<Circui_Model | null>(null);
  const [tours, setTours] = useState<Circui_Model[]>([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    _Axios.Get_Circuit().then((response) => {
      console.log('Raw response from API:', response.data);
      // L'API retourne déjà un tableau de Circui_Model complets
      // (chaque objet inclut déjà Itineraires, Equipements, Adrenalines, Includeds)
      const raw: Circui_Model[] = response.data as unknown as Circui_Model[];
      setTours(raw);
      setLoading(false);
    }).catch((error) => {
      console.error('Error fetching tours:', error);
    });

  }, []);

    if (loading) {
    return (
      <section id="circuits" className="py-24" style={{ backgroundColor: '#F8F4EF' }}>
        <div className="max-w-7xl mx-auto px-6 lg:px-12 text-center">
          <div
            className="font-playfair text-lg italic"
            style={{ color: '#8a8a8a' }}
          >
            Chargement des circuits…
          </div>
        </div>
      </section>
    );
  }
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <Hero />
      <About />
      <Tours Tours={tours} onTourSelect={setSelectedTour} />
      <Testimonials />
{/*      <Blog /> */}
      <Contact />
      <Footer />

      {selectedTour && (
        <TourDetail
          tour={selectedTour}
          onClose={() => setSelectedTour(null)}
        />
      )}
    </div>
  );
}

export default App;
