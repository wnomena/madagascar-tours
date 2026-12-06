import { Menu, X } from 'lucide-react';
import { useState } from 'react';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-forest" style={{ backgroundColor: '#2D4A3E' }}>
      <nav className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="flex justify-between items-center h-20">

          {/* Logo */}
          <button
            onClick={() => scrollToSection('accueil')}
            className="flex flex-col items-start cursor-pointer group"
          >
            <span
              className="font-playfair text-xl font-bold tracking-wide"
              style={{ color: '#F8F4EF' }}
            >
              Madagascar Tours
            </span>
            <span
              className="text-xs tracking-[0.2em] uppercase font-light mt-0.5 transition-opacity group-hover:opacity-80"
              style={{ color: '#C9A96E' }}
            >
              L'île continent
            </span>
          </button>

          {/* Menu desktop */}
          <div className="hidden md:flex items-center gap-10">
            {['accueil', 'circuits', 'temoignages', 'contact'].map((id) => (
              <button
                key={id}
                onClick={() => scrollToSection(id)}
                className="nav-link text-sm font-light tracking-widest uppercase"
                style={{ color: '#F8F4EF' }}
              >
                {id === 'accueil' && 'Accueil'}
                {id === 'circuits' && 'Circuits'}
                {id === 'temoignages' && 'Témoignages'}
                {id === 'contact' && 'Contact'}
              </button>
            ))}

            <button
              onClick={() => scrollToSection('contact')}
              className="text-sm tracking-widest uppercase px-6 py-2.5 border transition-all duration-300"
              style={{
                color: '#F8F4EF',
                borderColor: '#C9A96E',
              }}
              onMouseEnter={e => {
                (e.currentTarget as HTMLButtonElement).style.backgroundColor = '#C9A96E';
                (e.currentTarget as HTMLButtonElement).style.color = '#2D4A3E';
              }}
              onMouseLeave={e => {
                (e.currentTarget as HTMLButtonElement).style.backgroundColor = 'transparent';
                (e.currentTarget as HTMLButtonElement).style.color = '#F8F4EF';
              }}
            >
              Réserver
            </button>
          </div>

          {/* Menu hamburger mobile */}
          <button
            className="md:hidden p-2"
            style={{ color: '#F8F4EF' }}
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Menu"
          >
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Menu mobile */}
        {isMenuOpen && (
          <div
            className="md:hidden fixed inset-0 top-20 z-50 flex flex-col items-center justify-center gap-10"
            style={{ backgroundColor: '#2D4A3E' }}
          >
            {[
              { id: 'accueil', label: 'Accueil' },
              { id: 'circuits', label: 'Circuits' },
              { id: 'temoignages', label: 'Témoignages' },
              { id: 'contact', label: 'Contact' },
            ].map(({ id, label }) => (
              <button
                key={id}
                onClick={() => scrollToSection(id)}
                className="font-playfair text-3xl font-light italic transition-all duration-200"
                style={{ color: '#F8F4EF' }}
                onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.color = '#C9A96E'; }}
                onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.color = '#F8F4EF'; }}
              >
                {label}
              </button>
            ))}
            <button
              onClick={() => scrollToSection('contact')}
              className="mt-4 text-sm tracking-widest uppercase px-8 py-3 border"
              style={{ color: '#C9A96E', borderColor: '#C9A96E' }}
            >
              Réserver
            </button>
          </div>
        )}
      </nav>
    </header>
  );
}
