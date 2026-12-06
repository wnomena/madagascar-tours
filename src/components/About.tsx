import { Leaf, Users, Heart, Award } from 'lucide-react';

const values = [
  {
    icon: Heart,
    title: 'Passion du voyage',
    description: 'Notre amour pour Madagascar guide chacune de nos actions',
  },
  {
    icon: Users,
    title: 'Tourisme responsable',
    description: 'Respect des communautés locales et partage équitable des bénéfices',
  },
  {
    icon: Leaf,
    title: 'Préservation',
    description: 'Protection de l\'environnement et de la biodiversité unique de l\'île',
  },
  {
    icon: Award,
    title: 'Excellence',
    description: 'Service de qualité et expériences authentiques garanties',
  },
];

const stats = [
  { number: '10+', label: 'Années d\'expérience' },
  { number: '2 000+', label: 'Voyageurs satisfaits' },
  { number: '15+', label: 'Circuits proposés' },
];

export default function About() {
  return (
    <section className="bg-cream" style={{ backgroundColor: '#F8F4EF' }}>
      {/* Bloc principal : split image / texte */}
      <div className="grid md:grid-cols-2 min-h-[70vh]">
        {/* Image gauche */}
        <div className="relative overflow-hidden h-80 md:h-auto">
          <img
            src="https://images.pexels.com/photos/1257860/pexels-photo-1257860.jpeg?auto=compress&cs=tinysrgb&w=1200"
            alt="Lémuriens de Madagascar"
            className="w-full h-full object-cover"
          />
          {/* Badge discret sur l'image */}
          <div
            className="absolute bottom-6 left-6 px-4 py-2 text-xs tracking-widest uppercase"
            style={{ backgroundColor: '#2D4A3E', color: '#C9A96E' }}
          >
            Antananarivo, Madagascar
          </div>
        </div>

        {/* Texte droite */}
        <div className="flex flex-col justify-center px-10 md:px-16 py-16">
          <p
            className="text-xs tracking-[0.4em] uppercase mb-4"
            style={{ color: '#C9A96E' }}
          >
            À propos
          </p>
          <h2
            className="font-playfair text-4xl md:text-5xl font-bold leading-tight mb-2"
            style={{ color: '#1A1A1A' }}
          >
            Qui sommes-nous ?
          </h2>
          {/* Trait doré */}
          <div
            className="w-16 h-px mb-8"
            style={{ backgroundColor: '#C9A96E' }}
          />
          <p className="text-base leading-relaxed mb-6" style={{ color: '#4a4a4a' }}>
            Madagascar Tours est une agence spécialisée dans l'organisation de voyages authentiques
            et responsables à Madagascar. Basée à Antananarivo, nous partageons depuis plus de 10 ans
            notre passion pour cette île extraordinaire avec des voyageurs du monde entier.
          </p>
          <p className="text-base leading-relaxed" style={{ color: '#4a4a4a' }}>
            Chaque circuit est conçu pour allier découverte, confort et respect de l'environnement —
            parce que voyager mieux, c'est voyager plus loin dans le temps.
          </p>

          {/* Valeurs */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-10">
            {values.map(({ icon: Icon, title, description }) => (
              <div key={title} className="flex items-start gap-3">
                <div className="mt-0.5 flex-shrink-0">
                  <Icon className="h-5 w-5" style={{ color: '#2D4A3E' }} />
                </div>
                <div>
                  <p className="font-semibold text-sm mb-0.5" style={{ color: '#1A1A1A' }}>{title}</p>
                  <p className="text-sm leading-relaxed" style={{ color: '#6a6a6a' }}>{description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bande statistiques */}
      <div
        className="grid grid-cols-3 divide-x"
        style={{ backgroundColor: '#2D4A3E', borderColor: 'rgba(201,169,110,0.2)' }}
      >
        {stats.map(({ number, label }) => (
          <div key={label} className="py-12 text-center">
            <div
              className="font-playfair text-4xl md:text-5xl font-bold mb-2"
              style={{ color: '#C9A96E' }}
            >
              {number}
            </div>
            <div
              className="text-xs tracking-widest uppercase font-light"
              style={{ color: 'rgba(248,244,239,0.7)' }}
            >
              {label}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
