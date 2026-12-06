import { Clock, TrendingUp } from 'lucide-react';
import type { Circui_Model } from '../../personnalised_model/database_models';

interface TourCardProps {
  tour: Circui_Model;
  onSelect: (tour: Circui_Model) => void;
}

const difficultyMap: Record<number, { label: string; color: string }> = {
  1: { label: 'Facile', color: '#4A7A6A' },
  2: { label: 'Modéré', color: '#C9A96E' },
  3: { label: 'Difficile', color: '#8B3A3A' },
};

function getDifficultyStyle(difficulty: number) {
  return difficultyMap[difficulty] ?? { label: `Niveau ${difficulty}`, color: '#2D4A3E' };
}

export default function TourCard({ tour, onSelect }: TourCardProps) {
  const diff = getDifficultyStyle(tour.difficulty);

  return (
    <article
      className="group cursor-pointer overflow-hidden bg-white flex flex-col"
      style={{ boxShadow: '0 2px 20px rgba(0,0,0,0.06)' }}
      onClick={() => onSelect(tour)}
    >
      {/* Image — 60% de la carte */}
      <div className="relative overflow-hidden" style={{ height: '260px' }}>
        <img
          src={`http://localhost:8080/get/image/${tour.image}`}
          alt={tour.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        {/* Dégradé bas sur l'image */}
        <div
          className="absolute inset-0"
          style={{ background: 'linear-gradient(to top, rgba(26,26,26,0.5) 0%, transparent 60%)' }}
        />

        {/* Badge difficulté */}
        <div
          className="absolute top-4 left-4 px-3 py-1 text-xs tracking-widest uppercase font-medium"
          style={{ backgroundColor: diff.color, color: '#fff' }}
        >
          {diff.label}
        </div>

        {/* Prix sur l'image */}
        <div className="absolute bottom-4 right-4 text-right">
          <span className="font-playfair text-2xl font-bold" style={{ color: '#F8F4EF' }}>
            {tour.price}€
          </span>
          <span className="text-xs block" style={{ color: 'rgba(248,244,239,0.7)' }}>
            / personne
          </span>
        </div>
      </div>

      {/* Contenu */}
      <div className="flex flex-col flex-1 p-6">
        <h3
          className="font-playfair text-xl font-semibold mb-2 leading-snug"
          style={{ color: '#1A1A1A' }}
        >
          {tour.title}
        </h3>
        <p
          className="text-sm leading-relaxed line-clamp-2 mb-5 flex-1"
          style={{ color: '#6a6a6a' }}
        >
          {tour.subtitle}
        </p>

        {/* Meta */}
        <div
          className="flex items-center gap-5 pt-4 text-xs tracking-wide"
          style={{ borderTop: '1px solid #ede8e1', color: '#8a8a8a' }}
        >
          <span className="flex items-center gap-1.5">
            <Clock className="h-3.5 w-3.5" style={{ color: '#2D4A3E' }} />
            {tour.duration}
          </span>
          <span className="flex items-center gap-1.5">
            <TrendingUp className="h-3.5 w-3.5" style={{ color: '#2D4A3E' }} />
            {diff.label}
          </span>

          {/* CTA éditorial */}
          <span
            className="ml-auto text-xs font-medium flex items-center gap-1 transition-all duration-200 group-hover:gap-2"
            style={{ color: '#2D4A3E' }}
          >
            Voir détails <span>→</span>
          </span>
        </div>
      </div>
    </article>
  );
}
