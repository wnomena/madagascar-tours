import { Facebook, Instagram, MessageCircle, MapPin, Phone, Mail } from 'lucide-react';

const WHATSAPP_NUMBER = '261340000000';

export default function Footer() {
  return (
    <footer style={{ backgroundColor: '#1a2e26' }}>

      {/* Corps principal */}
      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">

          {/* Colonne 1 — Marque */}
          <div>
            <p
              className="font-playfair text-2xl font-bold mb-1"
              style={{ color: '#F8F4EF' }}
            >
              Madagascar Tours
            </p>
            <p
              className="text-xs tracking-[0.3em] uppercase mb-6"
              style={{ color: '#C9A96E' }}
            >
              L'île continent vous attend
            </p>
            <div className="h-px w-10 mb-6" style={{ backgroundColor: '#C9A96E' }} />
            <p className="text-sm leading-relaxed" style={{ color: 'rgba(248,244,239,0.6)' }}>
              Agence spécialisée dans les voyages authentiques et responsables à Madagascar.
              Basée à Antananarivo depuis plus de 10 ans.
            </p>

            {/* Réseaux sociaux */}
            <div className="flex items-center gap-3 mt-8">
              <a
                href="#"
                aria-label="Facebook"
                className="transition-all duration-200"
                style={{ color: 'rgba(248,244,239,0.5)' }}
                onMouseEnter={e => { (e.currentTarget as HTMLAnchorElement).style.color = '#C9A96E'; }}
                onMouseLeave={e => { (e.currentTarget as HTMLAnchorElement).style.color = 'rgba(248,244,239,0.5)'; }}
              >
                <Facebook className="h-5 w-5" />
              </a>
              <a
                href="#"
                aria-label="Instagram"
                className="transition-all duration-200"
                style={{ color: 'rgba(248,244,239,0.5)' }}
                onMouseEnter={e => { (e.currentTarget as HTMLAnchorElement).style.color = '#C9A96E'; }}
                onMouseLeave={e => { (e.currentTarget as HTMLAnchorElement).style.color = 'rgba(248,244,239,0.5)'; }}
              >
                <Instagram className="h-5 w-5" />
              </a>
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="transition-all duration-200"
                style={{ color: 'rgba(248,244,239,0.5)' }}
                onMouseEnter={e => { (e.currentTarget as HTMLAnchorElement).style.color = '#C9A96E'; }}
                onMouseLeave={e => { (e.currentTarget as HTMLAnchorElement).style.color = 'rgba(248,244,239,0.5)'; }}
              >
                <MessageCircle className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Colonne 2 — Navigation */}
          <div>
            <p
              className="text-xs tracking-[0.3em] uppercase font-medium mb-6"
              style={{ color: '#C9A96E' }}
            >
              Navigation
            </p>
            <ul className="space-y-3">
              {[
                { href: '#accueil', label: 'Accueil' },
                { href: '#circuits', label: 'Nos Circuits' },
                { href: '#temoignages', label: 'Témoignages' },
                { href: '#contact', label: 'Contact' },
              ].map(({ href, label }) => (
                <li key={href}>
                  <a
                    href={href}
                    className="text-sm nav-link transition-colors duration-200"
                    style={{ color: 'rgba(248,244,239,0.6)' }}
                    onMouseEnter={e => { (e.currentTarget as HTMLAnchorElement).style.color = '#F8F4EF'; }}
                    onMouseLeave={e => { (e.currentTarget as HTMLAnchorElement).style.color = 'rgba(248,244,239,0.6)'; }}
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Colonne 3 — Contact */}
          <div>
            <p
              className="text-xs tracking-[0.3em] uppercase font-medium mb-6"
              style={{ color: '#C9A96E' }}
            >
              Contact
            </p>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="h-4 w-4 flex-shrink-0 mt-0.5" style={{ color: '#C9A96E' }} />
                <span className="text-sm" style={{ color: 'rgba(248,244,239,0.6)' }}>
                  Antananarivo 101, Madagascar
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-4 w-4 flex-shrink-0" style={{ color: '#C9A96E' }} />
                <span className="text-sm" style={{ color: 'rgba(248,244,239,0.6)' }}>
                  +261 34 00 000 00
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-4 w-4 flex-shrink-0" style={{ color: '#C9A96E' }} />
                <span className="text-sm" style={{ color: 'rgba(248,244,239,0.6)' }}>
                  contact@madagascar-tours.mg
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Pied de page */}
      <div
        className="border-t"
        style={{ borderColor: 'rgba(201,169,110,0.15)' }}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-12 py-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p
            className="text-xs"
            style={{ color: 'rgba(248,244,239,0.35)' }}
          >
            © {new Date().getFullYear()} Madagascar Tours. Tous droits réservés.
          </p>
          <p
            className="text-xs tracking-widest uppercase"
            style={{ color: 'rgba(201,169,110,0.5)' }}
          >
            Membre ONTM · Tourisme responsable
          </p>
        </div>
      </div>
    </footer>
  );
}
