import {type Circui_Model} from "../../personnalised_model/database_models"
import { _Axios } from "../../personnalised_model/fetch_class"
import TourCard from './TourCard';

interface ToursProps {
  Tours: Circui_Model[];
  onTourSelect: (tour: Circui_Model) => void;
}

export default function Tours({ Tours, onTourSelect }: ToursProps) {

  return (
    <section id="circuits" className="py-24" style={{ backgroundColor: '#F8F4EF' }}>
      <div className="max-w-7xl mx-auto px-6 lg:px-12">

        {/* En-tête de section */}
        <div className="text-center mb-16">
          <p
            className="text-xs tracking-[0.4em] uppercase mb-4"
            style={{ color: '#C9A96E' }}
          >
            Explorations
          </p>
          <h2
            className="font-playfair text-4xl md:text-5xl font-bold mb-6"
            style={{ color: '#1A1A1A' }}
          >
            Nos Circuits Phares
          </h2>
          {/* Séparateur doré */}
          <div className="flex items-center justify-center gap-4 mb-6">
            <div className="h-px w-16" style={{ backgroundColor: '#C9A96E' }} />
            <div className="h-1.5 w-1.5 rotate-45" style={{ backgroundColor: '#C9A96E' }} />
            <div className="h-px w-16" style={{ backgroundColor: '#C9A96E' }} />
          </div>
          <p
            className="text-base max-w-2xl mx-auto leading-relaxed"
            style={{ color: '#6a6a6a' }}
          >
            Découvrez nos circuits soigneusement élaborés pour vous faire vivre
            une expérience inoubliable à Madagascar.
          </p>
        </div>

        {/* Grille de cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {Tours.map((tour) => (
            <TourCard key={tour.id} tour={tour} onSelect={onTourSelect} />
          ))}
        </div>
      </div>
    </section>
  );
}
