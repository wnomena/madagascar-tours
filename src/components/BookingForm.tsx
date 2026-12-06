import { useState } from 'react';
import { X, Calendar, Users, Mail, Phone, User, MessageSquare } from 'lucide-react';
import React from 'react';
import { type Circui_Model } from '../../personnalised_model/database_models';
import { _Axios } from '../../personnalised_model/fetch_class';

interface BookingFormProps {
  tour: Circui_Model;
  onClose: () => void;
}

const inputClass = 'input-underline text-sm';
const labelClass = 'block text-xs tracking-widest uppercase font-medium mb-2';

export default function BookingForm({ tour, onClose }: BookingFormProps) {
  const [formData, setFormData] = useState({
    full_name: '',
    email: '',
    phone: '',
    travelers: 1,
    start_date: '',
    message: '',
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      _Axios.Set_Contact({
        circuit_id: tour.id,
        name: formData.full_name,
        mail: formData.email,
        number: formData.phone,
        number_of_person: formData.travelers,
        begining: formData.start_date,
        subject: undefined,
        body: formData.message,
      }).then(() => {
        setSuccess(true);
        setTimeout(() => { onClose(); }, 3000);
      }).catch(function (err) { throw Error(err); });
    } catch (err) {
      console.error('Error creating booking:', err);
      setError('Une erreur est survenue. Veuillez réessayer.');
    } finally {
      setLoading(false);
    }
  };

  const totalPrice = tour.price * formData.travelers;

  if (success) {
    return (
      <div
        className="fixed inset-0 z-[60] flex items-center justify-center p-4"
        style={{ backgroundColor: 'rgba(26,26,26,0.7)' }}
      >
        <div
          className="p-12 max-w-md w-full text-center"
          style={{ backgroundColor: '#F8F4EF' }}
        >
          <div
            className="w-16 h-16 flex items-center justify-center mx-auto mb-6"
            style={{ backgroundColor: '#2D4A3E' }}
          >
            <svg className="w-7 h-7" fill="none" stroke="#C9A96E" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h3 className="font-playfair text-2xl font-bold mb-3" style={{ color: '#1A1A1A' }}>
            Demande envoyée !
          </h3>
          <p className="text-sm leading-relaxed" style={{ color: '#6a6a6a' }}>
            Nous avons bien reçu votre demande de réservation.
            Notre équipe vous contactera dans les plus brefs délais.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div
      className="fixed inset-0 z-[60] overflow-y-auto"
      style={{ backgroundColor: 'rgba(26,26,26,0.7)' }}
    >
      <div className="min-h-screen px-4 py-10 flex items-start justify-center">
        <div
          className="max-w-2xl w-full overflow-hidden shadow-2xl"
          style={{ backgroundColor: '#F8F4EF' }}
        >
          {/* En-tête */}
          <div
            className="relative p-8"
            style={{ backgroundColor: '#2D4A3E' }}
          >
            <button
              onClick={onClose}
              className="absolute top-5 right-5 p-2 transition-all duration-200"
              style={{ color: '#F8F4EF' }}
              onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.opacity = '0.6'; }}
              onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.opacity = '1'; }}
              aria-label="Fermer"
            >
              <X className="h-5 w-5" />
            </button>
            <p className="text-xs tracking-[0.3em] uppercase mb-2" style={{ color: '#C9A96E' }}>
              Réservation
            </p>
            <h2 className="font-playfair text-2xl font-bold" style={{ color: '#F8F4EF' }}>
              {tour.title}
            </h2>
          </div>

          {/* Formulaire */}
          <form onSubmit={handleSubmit} className="p-8 space-y-7">
            {error && (
              <div
                className="p-4 text-sm"
                style={{ backgroundColor: 'rgba(139,58,58,0.08)', borderLeft: '3px solid #8B3A3A', color: '#8B3A3A' }}
              >
                {error}
              </div>
            )}

            {/* Nom */}
            <div>
              <label className={labelClass} style={{ color: '#2D4A3E' }}>
                <User className="inline h-3.5 w-3.5 mr-1.5" />
                Nom complet *
              </label>
              <input
                type="text"
                required
                value={formData.full_name}
                onChange={(e) => setFormData({ ...formData, full_name: e.target.value })}
                className={inputClass}
                style={{ color: '#1A1A1A' }}
                placeholder="Votre nom et prénom"
              />
            </div>

            {/* Email + Téléphone */}
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <label className={labelClass} style={{ color: '#2D4A3E' }}>
                  <Mail className="inline h-3.5 w-3.5 mr-1.5" />
                  Email *
                </label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className={inputClass}
                  style={{ color: '#1A1A1A' }}
                  placeholder="votre@email.com"
                />
              </div>
              <div>
                <label className={labelClass} style={{ color: '#2D4A3E' }}>
                  <Phone className="inline h-3.5 w-3.5 mr-1.5" />
                  Téléphone *
                </label>
                <input
                  type="tel"
                  required
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className={inputClass}
                  style={{ color: '#1A1A1A' }}
                  placeholder="+33 6 00 00 00 00"
                />
              </div>
            </div>

            {/* Date + Voyageurs */}
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <label className={labelClass} style={{ color: '#2D4A3E' }}>
                  <Calendar className="inline h-3.5 w-3.5 mr-1.5" />
                  Date de départ souhaitée *
                </label>
                <input
                  type="date"
                  required
                  value={formData.start_date}
                  onChange={(e) => setFormData({ ...formData, start_date: e.target.value })}
                  min={new Date().toISOString().split('T')[0]}
                  className={inputClass}
                  style={{ color: '#1A1A1A' }}
                />
              </div>
              <div>
                <label className={labelClass} style={{ color: '#2D4A3E' }}>
                  <Users className="inline h-3.5 w-3.5 mr-1.5" />
                  Nombre de voyageurs *
                </label>
                <input
                  type="number"
                  required
                  min="1"
                  max="20"
                  value={formData.travelers}
                  onChange={(e) => setFormData({ ...formData, travelers: parseInt(e.target.value) || 1 })}
                  className={inputClass}
                  style={{ color: '#1A1A1A' }}
                />
              </div>
            </div>

            {/* Message */}
            <div>
              <label className={labelClass} style={{ color: '#2D4A3E' }}>
                <MessageSquare className="inline h-3.5 w-3.5 mr-1.5" />
                Demandes particulières
              </label>
              <textarea
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                rows={3}
                className={`${inputClass} resize-none`}
                style={{ color: '#1A1A1A' }}
                placeholder="Questions, besoins spécifiques, régimes alimentaires…"
              />
            </div>

            {/* Prix estimé */}
            <div
              className="p-5 flex items-center justify-between"
              style={{ backgroundColor: 'rgba(45,74,62,0.06)', borderLeft: '2px solid #C9A96E' }}
            >
              <div>
                <div className="text-xs tracking-widest uppercase mb-0.5" style={{ color: '#2D4A3E' }}>
                  Prix total estimé
                </div>
                <div className="text-xs" style={{ color: '#8a8a8a' }}>
                  {formData.travelers} voyageur{formData.travelers > 1 ? 's' : ''} × {tour.duration}
                </div>
              </div>
              <div className="font-playfair text-3xl font-bold" style={{ color: '#2D4A3E' }}>
                {totalPrice} €
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-4 pt-2">
              <button
                type="button"
                onClick={onClose}
                className="flex-1 px-6 py-4 text-sm tracking-widest uppercase border transition-all duration-200"
                style={{ color: '#6a6a6a', borderColor: '#d1c9be' }}
                onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.borderColor = '#2D4A3E'; (e.currentTarget as HTMLButtonElement).style.color = '#2D4A3E'; }}
                onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.borderColor = '#d1c9be'; (e.currentTarget as HTMLButtonElement).style.color = '#6a6a6a'; }}
              >
                Annuler
              </button>
              <button
                type="submit"
                disabled={loading}
                className="flex-1 px-6 py-4 text-sm tracking-widest uppercase font-medium transition-all duration-200 disabled:opacity-50"
                style={{ backgroundColor: '#2D4A3E', color: '#F8F4EF' }}
                onMouseEnter={e => { if (!loading) (e.currentTarget as HTMLButtonElement).style.backgroundColor = '#1a2e26'; }}
                onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.backgroundColor = '#2D4A3E'; }}
              >
                {loading ? 'Envoi en cours…' : 'Envoyer la demande'}
              </button>
            </div>

            <p className="text-xs text-center" style={{ color: '#aaa' }}>
              Cette demande ne constitue pas une réservation définitive.
              Notre équipe confirmera les disponibilités.
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}
