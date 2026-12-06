import { useState } from 'react';
import { Mail, Phone, MapPin, Send, Clock, MessageCircle } from 'lucide-react';
import { _Axios } from '../../personnalised_model/fetch_class';

const WHATSAPP_NUMBER = '261340000000'; // À remplacer par le vrai numéro

const contactInfos = [
  {
    icon: MapPin,
    title: 'Adresse',
    content: (
      <>
        Antananarivo, Madagascar<br />
        BP 1234
      </>
    ),
  },
  {
    icon: Phone,
    title: 'Téléphone',
    content: (
      <>
        +261 34 00 000 00<br />
        <span style={{ color: '#8a8a8a', fontSize: '0.85em' }}>+33 6 00 00 00 00 (France)</span>
      </>
    ),
  },
  {
    icon: MessageCircle,
    title: 'WhatsApp',
    content: (
      <a
        href={`https://wa.me/${WHATSAPP_NUMBER}`}
        target="_blank"
        rel="noopener noreferrer"
        className="transition-colors duration-200"
        style={{ color: '#2D4A3E' }}
        onMouseEnter={e => { (e.currentTarget as HTMLAnchorElement).style.color = '#C9A96E'; }}
        onMouseLeave={e => { (e.currentTarget as HTMLAnchorElement).style.color = '#2D4A3E'; }}
      >
        +261 34 00 000 00 →
      </a>
    ),
  },
  {
    icon: Mail,
    title: 'Email',
    content: 'contact@madagascar-tours.mg',
  },
  {
    icon: Clock,
    title: 'Horaires (EAT — UTC+3)',
    content: (
      <>
        Lundi – Vendredi : 8h – 18h<br />
        Samedi : 9h – 13h<br />
        <span style={{ color: '#8a8a8a', fontSize: '0.85em' }}>Support 24/7 pendant vos voyages</span>
      </>
    ),
  },
];

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess(false);

    try {
      _Axios.Set_Contact({
        name: formData.name,
        mail: formData.email,
        number: undefined,
        number_of_person: undefined,
        begining: undefined,
        body: formData.message,
        circuit_id: undefined,
        subject: formData.subject,
      }).then(() => {
        setSuccess(true);
        setFormData({ name: '', email: '', subject: '', message: '' });
        setTimeout(() => setSuccess(false), 5000);
      }).catch((err) => { throw Error(err); });
    } catch (err) {
      console.error('Error sending message:', err);
      setError('Une erreur est survenue. Veuillez réessayer.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="py-24" style={{ backgroundColor: '#F8F4EF' }}>
      <div className="max-w-7xl mx-auto px-6 lg:px-12">

        {/* En-tête */}
        <div className="text-center mb-16">
          <p
            className="text-xs tracking-[0.4em] uppercase mb-4"
            style={{ color: '#C9A96E' }}
          >
            Contactez-nous
          </p>
          <h2
            className="font-playfair text-4xl md:text-5xl font-bold mb-6"
            style={{ color: '#1A1A1A' }}
          >
            Planifions votre voyage
          </h2>
          <div className="flex items-center justify-center gap-4">
            <div className="h-px w-16" style={{ backgroundColor: '#C9A96E' }} />
            <div className="h-1.5 w-1.5 rotate-45" style={{ backgroundColor: '#C9A96E' }} />
            <div className="h-px w-16" style={{ backgroundColor: '#C9A96E' }} />
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-16 items-start">

          {/* Colonne gauche — Infos */}
          <div>
            <p className="text-base leading-relaxed mb-10" style={{ color: '#6a6a6a' }}>
              Une question sur nos circuits ? Besoin d'un voyage sur mesure ?
              Notre équipe basée à Antananarivo est disponible pour vous accompagner.
            </p>

            <div className="space-y-8">
              {contactInfos.map(({ icon: Icon, title, content }) => (
                <div
                  key={title}
                  className="flex items-start gap-5 pb-8"
                  style={{ borderBottom: '1px solid #ede8e1' }}
                >
                  <div
                    className="w-10 h-10 flex items-center justify-center flex-shrink-0"
                    style={{ backgroundColor: '#2D4A3E' }}
                  >
                    <Icon className="h-4 w-4" style={{ color: '#C9A96E' }} />
                  </div>
                  <div>
                    <p
                      className="text-xs tracking-widest uppercase mb-1 font-medium"
                      style={{ color: '#2D4A3E' }}
                    >
                      {title}
                    </p>
                    <p className="text-sm leading-relaxed" style={{ color: '#4a4a4a' }}>
                      {content}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Lien WhatsApp rapide */}
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=Bonjour, je souhaite avoir des informations sur vos circuits à Madagascar.`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 mt-8 text-sm tracking-widest uppercase px-6 py-3 border transition-all duration-300"
              style={{ color: '#2D4A3E', borderColor: '#2D4A3E' }}
              onMouseEnter={e => {
                (e.currentTarget as HTMLAnchorElement).style.backgroundColor = '#2D4A3E';
                (e.currentTarget as HTMLAnchorElement).style.color = '#F8F4EF';
              }}
              onMouseLeave={e => {
                (e.currentTarget as HTMLAnchorElement).style.backgroundColor = 'transparent';
                (e.currentTarget as HTMLAnchorElement).style.color = '#2D4A3E';
              }}
            >
              <MessageCircle className="h-4 w-4" />
              Écrire sur WhatsApp
            </a>
          </div>

          {/* Colonne droite — Formulaire */}
          <div>
            <form onSubmit={handleSubmit} className="space-y-8">

              {/* Alerte succès */}
              {success && (
                <div
                  className="p-4 text-sm flex items-start gap-3"
                  style={{ backgroundColor: 'rgba(45,74,62,0.08)', borderLeft: '3px solid #2D4A3E', color: '#2D4A3E' }}
                >
                  <svg className="w-4 h-4 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>Message envoyé avec succès. Nous vous répondrons dans les plus brefs délais.</span>
                </div>
              )}

              {/* Alerte erreur */}
              {error && (
                <div
                  className="p-4 text-sm"
                  style={{ backgroundColor: 'rgba(139,58,58,0.08)', borderLeft: '3px solid #8B3A3A', color: '#8B3A3A' }}
                >
                  {error}
                </div>
              )}

              {/* Champs en grille */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                <div>
                  <label
                    htmlFor="name"
                    className="block text-xs tracking-widest uppercase mb-2 font-medium"
                    style={{ color: '#2D4A3E' }}
                  >
                    Nom complet *
                  </label>
                  <input
                    type="text"
                    id="name"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="input-underline text-sm"
                    style={{ color: '#1A1A1A' }}
                    placeholder="Votre nom"
                  />
                </div>
                <div>
                  <label
                    htmlFor="email"
                    className="block text-xs tracking-widest uppercase mb-2 font-medium"
                    style={{ color: '#2D4A3E' }}
                  >
                    Email *
                  </label>
                  <input
                    type="email"
                    id="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="input-underline text-sm"
                    style={{ color: '#1A1A1A' }}
                    placeholder="votre@email.com"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="subject"
                  className="block text-xs tracking-widest uppercase mb-2 font-medium"
                  style={{ color: '#2D4A3E' }}
                >
                  Sujet *
                </label>
                <input
                  type="text"
                  id="subject"
                  required
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  className="input-underline text-sm"
                  style={{ color: '#1A1A1A' }}
                  placeholder="Objet de votre message"
                />
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="block text-xs tracking-widest uppercase mb-2 font-medium"
                  style={{ color: '#2D4A3E' }}
                >
                  Message *
                </label>
                <textarea
                  id="message"
                  required
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  rows={5}
                  className="input-underline text-sm resize-none"
                  style={{ color: '#1A1A1A' }}
                  placeholder="Votre message…"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="flex items-center gap-3 px-8 py-4 text-sm tracking-widest uppercase font-medium transition-all duration-300 disabled:opacity-50"
                style={{ backgroundColor: '#2D4A3E', color: '#F8F4EF' }}
                onMouseEnter={e => { if (!loading) (e.currentTarget as HTMLButtonElement).style.backgroundColor = '#1a2e26'; }}
                onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.backgroundColor = '#2D4A3E'; }}
              >
                <Send className="h-4 w-4" />
                {loading ? 'Envoi en cours…' : 'Envoyer le message'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
