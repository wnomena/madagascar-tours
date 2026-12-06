export default function Hero() {
  const scrollToCircuits = () => {
    document.getElementById('circuits')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="accueil" className="relative h-screen flex items-end justify-start overflow-hidden">
      {/* Image de fond — Allée des Baobabs */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.pexels.com/photos/2614818/pexels-photo-2614818.jpeg?auto=compress&cs=tinysrgb&w=1920"
          alt="Allée des Baobabs, Madagascar"
          className="w-full h-full object-cover"
        />
        {/* Dégradé gauche → transparent pour texte */}
        <div
          className="absolute inset-0"
          style={{
            background: 'linear-gradient(to right, rgba(26,26,26,0.85) 0%, rgba(26,26,26,0.4) 55%, transparent 100%)',
          }}
        />
        {/* Dégradé bas */}
        <div
          className="absolute inset-0"
          style={{
            background: 'linear-gradient(to top, rgba(26,26,26,0.6) 0%, transparent 50%)',
          }}
        />
      </div>

      {/* Contenu principal — aligné en bas à gauche */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12 w-full pb-24 md:pb-32">
        <div className="max-w-2xl">
          {/* Surtitre */}
          <p
            className="text-xs tracking-[0.4em] uppercase mb-6 animate-fade-in"
            style={{ color: '#C9A96E', animationDelay: '0.2s', opacity: 0 }}
          >
            🇲🇬 &nbsp; Île de l'Océan Indien
          </p>

          {/* Titre principal */}
          <h1
            className="font-playfair font-bold leading-none mb-6 animate-fade-up"
            style={{
              color: '#F8F4EF',
              fontSize: 'clamp(3rem, 7vw, 6rem)',
              animationDelay: '0.4s',
              opacity: 0,
            }}
          >
            Découvrez<br />
            <em style={{ color: '#C9A96E' }}>Madagascar</em>
          </h1>

          {/* Sous-titre */}
          <p
            className="text-lg font-light leading-relaxed mb-10 animate-fade-up"
            style={{ color: 'rgba(248,244,239,0.8)', animationDelay: '0.6s', opacity: 0 }}
          >
            Paysages uniques, faune extraordinaire,<br className="hidden md:block" />
            traditions authentiques — une île hors du commun.
          </p>

          {/* Boutons */}
          <div
            className="flex flex-col sm:flex-row gap-4 animate-fade-up"
            style={{ animationDelay: '0.8s', opacity: 0 }}
          >
            <button
              onClick={scrollToCircuits}
              className="inline-flex items-center gap-3 px-8 py-4 text-sm tracking-widest uppercase font-medium transition-all duration-300"
              style={{ backgroundColor: '#C9A96E', color: '#1A1A1A' }}
              onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.backgroundColor = '#b8903a'; }}
              onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.backgroundColor = '#C9A96E'; }}
            >
              Explorer nos circuits
              <span className="text-lg">→</span>
            </button>

            <button
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              className="inline-flex items-center gap-3 px-8 py-4 text-sm tracking-widest uppercase font-medium border transition-all duration-300"
              style={{ color: '#F8F4EF', borderColor: 'rgba(248,244,239,0.4)' }}
              onMouseEnter={e => {
                (e.currentTarget as HTMLButtonElement).style.borderColor = '#C9A96E';
                (e.currentTarget as HTMLButtonElement).style.color = '#C9A96E';
              }}
              onMouseLeave={e => {
                (e.currentTarget as HTMLButtonElement).style.borderColor = 'rgba(248,244,239,0.4)';
                (e.currentTarget as HTMLButtonElement).style.color = '#F8F4EF';
              }}
            >
              Nous contacter
            </button>
          </div>
        </div>
      </div>

      {/* Scroll indicator vertical — minimaliste */}
      <div className="absolute bottom-10 right-12 z-10 hidden md:flex flex-col items-center gap-2">
        <span
          className="text-xs tracking-[0.3em] uppercase rotate-90 origin-center mb-6"
          style={{ color: 'rgba(248,244,239,0.5)' }}
        >
          Scroll
        </span>
        <div
          className="w-px h-16 animate-scroll-line"
          style={{ backgroundColor: '#C9A96E' }}
        />
      </div>
    </section>
  );
}
