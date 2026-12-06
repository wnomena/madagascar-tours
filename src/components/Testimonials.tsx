import { useState } from 'react';
import { Star } from 'lucide-react';
import type { Testimonial } from '../../personnalised_model/database_models';

export default function Testimonials() {
  const [testimonials] = useState<Testimonial[]>([]);

  return (
    <section
      id="temoignages"
      className="py-24"
      style={{ backgroundColor: '#2D4A3E' }}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12">

        {/* En-tête */}
        <div className="text-center mb-16">
          <p
            className="text-xs tracking-[0.4em] uppercase mb-4"
            style={{ color: '#C9A96E' }}
          >
            Témoignages
          </p>
          <h2
            className="font-playfair text-4xl md:text-5xl font-bold mb-6"
            style={{ color: '#F8F4EF' }}
          >
            Ils ont voyagé avec nous
          </h2>
          <div className="flex items-center justify-center gap-4">
            <div className="h-px w-16" style={{ backgroundColor: '#C9A96E' }} />
            <div className="h-1.5 w-1.5 rotate-45" style={{ backgroundColor: '#C9A96E' }} />
            <div className="h-px w-16" style={{ backgroundColor: '#C9A96E' }} />
          </div>
        </div>

        {/* Témoignages ou état vide */}
        {testimonials.length === 0 ? (
          /* État vide élégant */
          <div className="text-center py-16">
            <p
              className="font-playfair text-3xl italic mb-4"
              style={{ color: 'rgba(248,244,239,0.6)' }}
            >
              "L'aventure vous attend."
            </p>
            <p
              className="text-sm tracking-wide mb-8"
              style={{ color: 'rgba(248,244,239,0.4)' }}
            >
              Soyez parmi les premiers à partager votre expérience Madagascar.
            </p>
            <button
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              className="text-sm tracking-widest uppercase px-8 py-3 border transition-all duration-300"
              style={{ color: '#C9A96E', borderColor: '#C9A96E' }}
              onMouseEnter={e => {
                (e.currentTarget as HTMLButtonElement).style.backgroundColor = '#C9A96E';
                (e.currentTarget as HTMLButtonElement).style.color = '#2D4A3E';
              }}
              onMouseLeave={e => {
                (e.currentTarget as HTMLButtonElement).style.backgroundColor = 'transparent';
                (e.currentTarget as HTMLButtonElement).style.color = '#C9A96E';
              }}
            >
              Réserver votre voyage
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial) => (
              <div
                key={testimonial.id}
                className="p-8"
                style={{
                  backgroundColor: 'rgba(248,244,239,0.06)',
                  borderTop: '1px solid rgba(201,169,110,0.3)',
                }}
              >
                {/* Étoiles */}
                <div className="flex gap-1 mb-6">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className="h-4 w-4"
                      style={{
                        color: i < testimonial.rating ? '#C9A96E' : 'rgba(248,244,239,0.2)',
                        fill: i < testimonial.rating ? '#C9A96E' : 'transparent',
                      }}
                    />
                  ))}
                </div>

                {/* Guillemet décoratif */}
                <p
                  className="font-playfair text-4xl leading-none mb-2"
                  style={{ color: '#C9A96E' }}
                >
                  "
                </p>

                <p
                  className="text-base leading-relaxed italic mb-6"
                  style={{ color: 'rgba(248,244,239,0.8)' }}
                >
                  {testimonial.comment}
                </p>

                <div
                  className="pt-4"
                  style={{ borderTop: '1px solid rgba(248,244,239,0.1)' }}
                >
                  <p
                    className="font-semibold text-sm tracking-wide"
                    style={{ color: '#F8F4EF' }}
                  >
                    {testimonial.author_name}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
