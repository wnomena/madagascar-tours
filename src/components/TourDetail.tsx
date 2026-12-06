import { X, Clock, TrendingUp, Check, MapPin, Calendar } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import BookingForm from './BookingForm';

import { Order, type Circui_Model } from '../../personnalised_model/database_models';

interface TourDetailProps {
  tour: Circui_Model;
  onClose: () => void;
}

export default function TourDetail({ tour, onClose }: TourDetailProps) {
  const link = `http://localhost:8080/get/image`;
  const [showBooking, setShowBooking] = useState(false);
  const itinerary_order = useMemo(() => {
    return Order(tour.Itineraires ?? []);
  }, [tour.Itineraires]);

  useEffect(() => {
    console.log(tour);
  }, [tour]);

  return (
    <div
      className="fixed inset-0 z-50 overflow-y-auto"
      style={{ backgroundColor: 'rgba(26,26,26,0.7)', backdropFilter: 'blur(4px)' }}
    >
      <div className="min-h-screen px-4 py-10">
        <div
          className="max-w-5xl mx-auto shadow-2xl overflow-hidden"
          style={{ backgroundColor: '#F8F4EF' }}
        >
          {/* Image hero du circuit */}
          <div className="relative h-80 md:h-[480px]">
            <img
              src={`${link}/${tour.image}`}
              alt={tour.title}
              className="w-full h-full object-cover"
            />
            <div
              className="absolute inset-0"
              style={{ background: 'linear-gradient(to top, rgba(26,26,26,0.75) 0%, rgba(26,26,26,0.1) 60%)' }}
            />

            {/* Bouton fermer */}
            <button
              onClick={onClose}
              className="absolute top-5 right-5 z-10 p-2 transition-all duration-200"
              style={{ backgroundColor: 'rgba(248,244,239,0.15)', color: '#F8F4EF' }}
              onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.backgroundColor = 'rgba(248,244,239,0.3)'; }}
              onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.backgroundColor = 'rgba(248,244,239,0.15)'; }}
              aria-label="Fermer"
            >
              <X className="h-5 w-5" />
            </button>

            {/* Titre sur l'image */}
            <div className="absolute bottom-0 left-0 right-0 p-8 md:p-12">
              <h1
                className="font-playfair font-bold leading-tight mb-2"
                style={{ color: '#F8F4EF', fontSize: 'clamp(2rem, 5vw, 3.5rem)' }}
              >
                {tour.title}
              </h1>
              <p style={{ color: 'rgba(248,244,239,0.75)', fontSize: '1.05rem' }}>
                {tour.subtitle}
              </p>
            </div>
          </div>

          {/* Méta-données : durée / difficulté / prix */}
          <div
            className="grid grid-cols-3 divide-x"
            style={{ backgroundColor: '#2D4A3E', borderColor: 'rgba(201,169,110,0.2)' }}
          >
            {[
              { icon: Clock, label: 'Durée', value: tour.duration },
              { icon: TrendingUp, label: 'Difficulté', value: ['', 'Facile', 'Modéré', 'Difficile'][tour.difficulty] ?? `Niveau ${tour.difficulty}` },
              { icon: null, label: 'À partir de', value: `${tour.price} €` },
            ].map(({ icon: Icon, label, value }) => (
              <div key={label} className="py-6 px-8 flex flex-col items-center text-center">
                {Icon && <Icon className="h-4 w-4 mb-2" style={{ color: '#C9A96E' }} />}
                <div className="text-xs tracking-widest uppercase mb-1" style={{ color: 'rgba(248,244,239,0.5)' }}>
                  {label}
                </div>
                <div className="font-playfair font-semibold text-lg" style={{ color: '#F8F4EF' }}>
                  {value}
                </div>
              </div>
            ))}
          </div>

          {/* Contenu principal */}
          <div className="p-8 md:p-12">

            {/* Description + Points forts */}
            <div className="grid md:grid-cols-2 gap-12 mb-12 pb-12" style={{ borderBottom: '1px solid #ede8e1' }}>
              <div>
                <p className="text-xs tracking-[0.3em] uppercase mb-3" style={{ color: '#C9A96E' }}>Description</p>
                <h2 className="font-playfair text-2xl font-semibold mb-4" style={{ color: '#1A1A1A' }}>
                  Le circuit en détail
                </h2>
                <p className="text-sm leading-relaxed whitespace-pre-line" style={{ color: '#4a4a4a' }}>
                  {tour.description}
                </p>
              </div>

              <div>
                <p className="text-xs tracking-[0.3em] uppercase mb-3" style={{ color: '#C9A96E' }}>Points forts</p>
                <h2 className="font-playfair text-2xl font-semibold mb-4" style={{ color: '#1A1A1A' }}>
                  Ce qui vous attend
                </h2>
                <ul className="space-y-3">
                  {(tour.Adrenalines ?? []).map(({ id, content }) => (
                    <li key={id} className="flex items-start gap-3">
                      <Check className="h-4 w-4 flex-shrink-0 mt-0.5" style={{ color: '#2D4A3E' }} />
                      <span className="text-sm leading-relaxed" style={{ color: '#4a4a4a' }}>{content}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Itinéraire */}
            <div className="mb-12 pb-12" style={{ borderBottom: '1px solid #ede8e1' }}>
              <div className="flex items-center gap-3 mb-8">
                <MapPin className="h-5 w-5" style={{ color: '#2D4A3E' }} />
                <div>
                  <p className="text-xs tracking-[0.3em] uppercase" style={{ color: '#C9A96E' }}>Jour par jour</p>
                  <h2 className="font-playfair text-2xl font-semibold" style={{ color: '#1A1A1A' }}>
                    Itinéraire détaillé
                  </h2>
                </div>
              </div>

              <div className="space-y-4">
                {itinerary_order.sort((a, b) => a.order_id - b.order_id).map(({ day, id, place, description }) => (
                  <div
                    key={id}
                    className="flex gap-5 p-6"
                    style={{ backgroundColor: 'rgba(45,74,62,0.04)', borderLeft: '2px solid #C9A96E' }}
                  >
                    <div
                      className="font-playfair font-bold text-xl flex-shrink-0 w-10 h-10 flex items-center justify-center"
                      style={{ backgroundColor: '#2D4A3E', color: '#C9A96E' }}
                    >
                      {day}
                    </div>
                    <div>
                      <h3 className="font-semibold mb-1" style={{ color: '#1A1A1A' }}>{place}</h3>
                      <p className="text-sm leading-relaxed" style={{ color: '#6a6a6a' }}>{description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Inclus + Équipement */}
            <div className="grid md:grid-cols-2 gap-12 mb-12 pb-12" style={{ borderBottom: '1px solid #ede8e1' }}>
              <div>
                <p className="text-xs tracking-[0.3em] uppercase mb-3" style={{ color: '#C9A96E' }}>Inclus</p>
                <h2 className="font-playfair text-2xl font-semibold mb-4" style={{ color: '#1A1A1A' }}>
                  Dans le prix
                </h2>
                <ul className="space-y-2">
                  {(tour.Includeds ?? []).map(({ id, content }) => (
                    <li key={id} className="flex items-start gap-3">
                      <Check className="h-4 w-4 flex-shrink-0 mt-0.5" style={{ color: '#2D4A3E' }} />
                      <span className="text-sm" style={{ color: '#4a4a4a' }}>{content}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <p className="text-xs tracking-[0.3em] uppercase mb-3" style={{ color: '#C9A96E' }}>Préparation</p>
                <h2 className="font-playfair text-2xl font-semibold mb-4" style={{ color: '#1A1A1A' }}>
                  Équipement nécessaire
                </h2>
                <ul className="space-y-2">
                  {(tour.Equipements ?? []).map(({ id, equipment }) => (
                    <li key={id} className="flex items-start gap-3">
                      <span className="text-xs mt-1 flex-shrink-0" style={{ color: '#C9A96E' }}>—</span>
                      <span className="text-sm" style={{ color: '#4a4a4a' }}>{equipment}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* CTA Réservation */}
            <div
              className="p-8 md:p-10 flex flex-col md:flex-row items-center justify-between gap-6"
              style={{ backgroundColor: '#2D4A3E' }}
            >
              <div>
                <h3 className="font-playfair text-2xl font-bold mb-1" style={{ color: '#F8F4EF' }}>
                  Prêt pour l'aventure ?
                </h3>
                <p className="text-sm" style={{ color: 'rgba(201,169,110,0.8)' }}>
                  Réservez maintenant ou demandez un devis personnalisé
                </p>
              </div>
              <button
                onClick={() => setShowBooking(true)}
                className="flex items-center gap-3 px-8 py-4 text-sm tracking-widest uppercase font-medium transition-all duration-300 whitespace-nowrap"
                style={{ backgroundColor: '#C9A96E', color: '#1A1A1A' }}
                onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.backgroundColor = '#b8903a'; }}
                onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.backgroundColor = '#C9A96E'; }}
              >
                <Calendar className="h-4 w-4" />
                Réserver ce circuit
              </button>
            </div>
          </div>
        </div>
      </div>

      {showBooking && (
        <BookingForm
          tour={tour}
          onClose={() => setShowBooking(false)}
        />
      )}
    </div>
  );
}
