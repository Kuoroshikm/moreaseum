import {FormEvent, useEffect, useState} from 'react';
import {CheckCircle2, X} from 'lucide-react';
import {UpcomingEventItem} from '../data/museumData';

interface EventRsvpDialogProps {
  event: UpcomingEventItem | null;
  onClose: () => void;
}

export function EventRsvpDialog({event, onClose}: EventRsvpDialogProps) {
  const [visitorName, setVisitorName] = useState('');
  const [visitorEmail, setVisitorEmail] = useState('');
  const [seats, setSeats] = useState('1');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    setSubmitted(false);
    setVisitorName('');
    setVisitorEmail('');
    setSeats('1');
  }, [event]);

  useEffect(() => {
    if (!event) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [event, onClose]);

  if (!event) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!visitorName.trim() || !visitorEmail.trim()) return;
    setSubmitted(true);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1A0F0A]/85 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="rsvp-dialog-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg bg-[#2C1A10] border border-[#5C3D2E] border-t-2 border-t-[#CA8A04] rounded-[6px] quest-modal-shadow overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 px-6 py-4 border-b border-[#3D2517]">
          <div>
            <p className="font-mono text-xs text-[#CA8A04] uppercase tracking-wider">
              {event.date} · {event.time}
            </p>
            <h2
              id="rsvp-dialog-title"
              className="font-display text-lg font-bold text-[#F5E6D3]"
            >
              {event.title}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close Event Reservation"
            className="min-w-[40px] min-h-[40px] flex items-center justify-center rounded-[4px] text-[#BFA98A] hover:text-[#F5E6D3] hover:bg-[#3D2517] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="p-6">
          {submitted ? (
            <div className="space-y-4 text-center py-4">
              <CheckCircle2 className="w-10 h-10 text-[#22C55E] mx-auto" aria-hidden="true" />
              <h3 className="font-display text-lg font-semibold text-[#F5E6D3]">
                Seat Reservation Confirmed
              </h3>
              <p className="text-sm text-[#BFA98A] leading-relaxed">
                Reserved {seats} {Number(seats) === 1 ? 'seat' : 'seats'} for{' '}
                <span className="text-[#F5E6D3]">{visitorName}</span> at{' '}
                <span className="text-[#F5E6D3]">{event.location}</span>. A confirmation pass has been prepared for{' '}
                <span className="text-[#F5E6D3]">{visitorEmail}</span>.
              </p>
              <button
                type="button"
                onClick={onClose}
                className="px-6 py-2.5 text-sm font-display font-semibold bg-[#CA8A04] text-[#1A0F0A] border border-[#DAA520] rounded-[4px] hover:bg-[#B8780A] transition-colors cursor-pointer"
              >
                Done
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <p className="text-sm text-[#BFA98A] leading-relaxed">
                {event.description}
              </p>
              <div className="text-xs text-[#BFA98A] py-2 border-y border-[#3D2517] flex items-center justify-between">
                <span>Speaker: {event.speaker}</span>
                <span className="tabular-nums">{event.seatsAvailable} seats remaining</span>
              </div>

              <div>
                <label
                  htmlFor="rsvp-name"
                  className="block text-sm font-medium text-[#F5E6D3] mb-1.5"
                >
                  Full Name
                </label>
                <input
                  id="rsvp-name"
                  type="text"
                  required
                  value={visitorName}
                  onChange={(e) => setVisitorName(e.target.value)}
                  placeholder="Enter your name"
                  className="w-full h-10 px-3 bg-[#1A0F0A] border border-[#5C3D2E] rounded-[4px] text-[#F5E6D3] placeholder-[#BFA98A]/60 focus:outline-none focus:border-[#CA8A04] focus:ring-2 focus:ring-[#CA8A04]/25"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="sm:col-span-2">
                  <label
                    htmlFor="rsvp-email"
                    className="block text-sm font-medium text-[#F5E6D3] mb-1.5"
                  >
                    Email Address
                  </label>
                  <input
                    id="rsvp-email"
                    type="email"
                    required
                    value={visitorEmail}
                    onChange={(e) => setVisitorEmail(e.target.value)}
                    placeholder="visitor@example.com"
                    className="w-full h-10 px-3 bg-[#1A0F0A] border border-[#5C3D2E] rounded-[4px] text-[#F5E6D3] placeholder-[#BFA98A]/60 focus:outline-none focus:border-[#CA8A04] focus:ring-2 focus:ring-[#CA8A04]/25"
                  />
                </div>
                <div>
                  <label
                    htmlFor="rsvp-seats"
                    className="block text-sm font-medium text-[#F5E6D3] mb-1.5"
                  >
                    Seats
                  </label>
                  <select
                    id="rsvp-seats"
                    value={seats}
                    onChange={(e) => setSeats(e.target.value)}
                    className="w-full h-10 px-3 bg-[#1A0F0A] border border-[#5C3D2E] rounded-[4px] text-[#F5E6D3] focus:outline-none focus:border-[#CA8A04] focus:ring-2 focus:ring-[#CA8A04]/25"
                  >
                    <option value="1">1 Seat</option>
                    <option value="2">2 Seats</option>
                    <option value="3">3 Seats</option>
                    <option value="4">4 Seats</option>
                  </select>
                </div>
              </div>

              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2 text-sm text-[#BFA98A] hover:text-[#F5E6D3] hover:bg-[#3D2517] rounded-[4px] transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 text-sm font-display font-semibold bg-[#CA8A04] text-[#1A0F0A] border border-[#DAA520] rounded-[4px] hover:bg-[#B8780A] transition-colors cursor-pointer"
                >
                  Confirm Reservation
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
