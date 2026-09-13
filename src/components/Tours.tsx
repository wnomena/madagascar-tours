import { useEffect, useState } from 'react';
import {type Circui_Model} from "../../personnalised_model/database_models"
import { _Axios } from "../../personnalised_model/fetch_class"
import TourCard from './TourCard';

interface ToursProps {
  onTourSelect: (tour: Circui_Model) => void;
}

export default function Tours({ onTourSelect }: ToursProps) {
  const [tours, setTours] = useState<Circui_Model[]>([]);
  const [loading, setLoading] = useState(true);

  async function fetchTours() {
    await _Axios.Get_Circuit().then((response) => {
      // L'API retourne déjà un tableau de Circui_Model complets
      // (chaque objet inclut déjà Itineraires, Equipements, Adrenalines, Includeds)
      const raw: Circui_Model[] = response.data as unknown as Circui_Model[];

      // Un seul setTours avec tout le tableau — évite le stale closure du for..of
      setTours(raw.map((c) => ({
        id:          c.id,
        title:       c.title,
        subtitle:    c.subtitle,
        description: c.description,
        duration:    c.duration,
        difficulty:  c.difficulty,
        image:       c.image,
        price:       c.price,
        Itineraires: c.Itineraires  ?? [],
        Equipements: c.Equipements  ?? [],
        Adrenalines: c.Adrenalines  ?? [],
        Includeds:   c.Includeds    ?? [],
      })));

    }).catch((error) => {
      console.error('Error fetching tours:', error);
    }).finally(() => setLoading(false));
  }
  useEffect(() => {
    fetchTours();
  }, []);
  if (loading) {
    return (
      <section id="circuits" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="animate-pulse text-gray-400">Chargement des circuits...</div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="circuits" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Nos Circuits Phares</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Découvrez nos circuits soigneusement élaborés pour vous faire vivre une expérience inoubliable à Madagascar
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {tours.map((tour) => (
            <TourCard key={tour.id} tour={tour} onSelect={onTourSelect} />
          ))}
        </div>
      </div>
    </section>
  );
}
