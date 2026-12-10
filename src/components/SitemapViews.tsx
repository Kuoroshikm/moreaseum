import {FormEvent, useState} from 'react';
import {
  Calendar,
  Clock,
  CheckCircle2,
  Compass,
  Mail,
  MapPin,
  Phone,
  Ticket,
  User,
} from 'lucide-react';
import {
  ARTISTS,
  ARTWORKS,
  ArtworkItem,
  CollectionPeriod,
  CONTACT_INFO,
  EXHIBITIONS,
  ExhibitionStatus,
  VISIT_INFO,
} from '../data/museumData';
import {MuseumImage} from './MuseumImage';

export function ExhibitionsView({
  onInspectArtwork,
  initialStatus = 'All',
}: {
  onInspectArtwork: (artwork: ArtworkItem) => void;
  initialStatus?: 'All' | ExhibitionStatus;
}) {
  const [statusFilter, setStatusFilter] = useState<'All' | ExhibitionStatus>(initialStatus);

  const statuses: ('All' | ExhibitionStatus)[] = ['All', 'Current', 'Upcoming', 'Past'];
  const filtered =
    statusFilter === 'All'
      ? EXHIBITIONS
      : EXHIBITIONS.filter((ex) => ex.status === statusFilter);

  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      <div className="border-b border-[#3D2517] pb-6 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="space-y-2 max-w-2xl">
          <p className="font-mono text-xs tracking-wider uppercase text-[#CA8A04]">
            Curatorial Calendar
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#F5E6D3]">
            Exhibitions Archive
          </h1>
          <p className="text-base text-[#BFA98A] leading-relaxed">
            Explore current gallery installations, upcoming scholarly retrospectives, and documented past exhibitions.
          </p>
        </div>

        <div
          className="flex flex-wrap items-center gap-2"
          role="tablist"
          aria-label="Filter exhibitions by status"
        >
          {statuses.map((status) => {
            const active = statusFilter === status;
            const label = status === 'All' ? 'All Exhibitions' : `${status} Exhibitions`;
            return (
              <button
                key={status}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setStatusFilter(status)}
                className={`px-4 py-2 text-xs font-display tracking-wider uppercase rounded-[2px] transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-[#CA8A04] text-[#1A0F0A] font-semibold'
                    : 'bg-[#2C1A10] text-[#BFA98A] border border-[#5C3D2E] hover:text-[#F5E6D3] hover:border-[#CA8A04]/60'
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {filtered.map((exhibition) => {
          const linkedArtwork = ARTWORKS.find((a) => a.id === exhibition.featuredArtworkId);
          return (
            <article
              key={exhibition.id}
              className="quest-card quest-card-interactive border-t-2 border-t-[#CA8A04] overflow-hidden flex flex-col"
            >
              <div className="aspect-[16/10] w-full border-b border-[#3D2517]">
                <MuseumImage
                  src={exhibition.imageUrl}
                  alt={exhibition.title}
                  title={exhibition.title}
                  className="w-full h-full"
                />
              </div>
              <div className="p-6 flex-1 flex flex-col justify-between space-y-5">
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#CA8A04] font-mono">
                    <span>{exhibition.status} Exhibition</span>
                    <span aria-hidden="true">·</span>
                    <span className="text-[#BFA98A]">{exhibition.dates}</span>
                  </div>
                  <h2 className="font-display text-xl font-semibold text-[#F5E6D3]">
                    {exhibition.title}
                  </h2>
                  <p className="text-sm italic text-[#BFA98A]">{exhibition.subtitle}</p>
                  <p className="text-sm leading-relaxed text-[#F5E6D3]/90">
                    {exhibition.summary}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#3D2517] flex flex-wrap items-center justify-between gap-3">
                  <div className="text-xs text-[#BFA98A]">
                    <p>{exhibition.galleryHall}</p>
                    <p>{exhibition.curator}</p>
                  </div>
                  {linkedArtwork && (
                    <button
                      type="button"
                      onClick={() => onInspectArtwork(linkedArtwork)}
                      className="px-4 py-2 text-xs font-display tracking-wider uppercase border border-[#CA8A04] text-[#CA8A04] rounded-[4px] hover:bg-[#CA8A04]/15 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      Inspect Key Work
                    </button>
                  )}
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

export function CollectionsView({
  onInspectArtwork,
  initialPeriod = 'All',
}: {
  onInspectArtwork: (artwork: ArtworkItem) => void;
  initialPeriod?: 'All' | CollectionPeriod;
}) {
  const [selectedPeriod, setSelectedPeriod] = useState<'All' | CollectionPeriod>(initialPeriod);
  const periods: ('All' | CollectionPeriod)[] = [
    'All',
    'Greek Art',
    'Roman Art',
    'Renaissance Art',
  ];

  const items =
    selectedPeriod === 'All'
      ? ARTWORKS
      : ARTWORKS.filter((item) => item.period === selectedPeriod);

  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      <div className="border-b border-[#3D2517] pb-6 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="space-y-2 max-w-2xl">
          <p className="font-mono text-xs tracking-wider uppercase text-[#CA8A04]">
            Permanent Art Gallery
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#F5E6D3]">
            Classical Collections
          </h1>
          <p className="text-base text-[#BFA98A] leading-relaxed">
            Browse curated masterworks across our Greek, Roman, and Renaissance gallery wings. Select any work to inspect its accession record.
          </p>
        </div>

        <div
          className="flex flex-wrap items-center gap-2"
          role="tablist"
          aria-label="Filter collections by period"
        >
          {periods.map((period) => {
            const active = selectedPeriod === period;
            return (
              <button
                key={period}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedPeriod(period)}
                className={`px-4 py-2 text-xs font-display tracking-wider uppercase rounded-[2px] transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-[#CA8A04] text-[#1A0F0A] font-semibold'
                    : 'bg-[#2C1A10] text-[#BFA98A] border border-[#5C3D2E] hover:text-[#F5E6D3] hover:border-[#CA8A04]/60'
                }`}
              >
                {period === 'All' ? 'All Periods' : period}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {items.map((artwork) => (
          <article
            key={artwork.id}
            className="quest-card quest-card-interactive border-t-2 border-t-[#CA8A04] flex flex-col overflow-hidden"
          >
            <button
              type="button"
              onClick={() => onInspectArtwork(artwork)}
              className="group relative aspect-[4/3] w-full overflow-hidden border-b border-[#3D2517] text-left cursor-pointer"
              aria-label={`Inspect ${artwork.title}`}
            >
              <MuseumImage
                src={artwork.imageUrl}
                alt={artwork.title}
                title={artwork.title}
                className="w-full h-full"
                imgClassName="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
              />
            </button>
            <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-xs text-[#BFA98A]">
                  <span className="text-[#CA8A04] font-medium">{artwork.period}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono">{artwork.date}</span>
                </div>
                <h2 className="font-display text-lg font-semibold text-[#F5E6D3]">
                  {artwork.title}
                </h2>
                <p className="text-xs text-[#BFA98A]">{artwork.artist}</p>
                <p className="text-sm leading-relaxed text-[#F5E6D3]/90">
                  {artwork.summary}
                </p>
              </div>

              <div className="pt-4 border-t border-[#3D2517] flex items-center justify-between gap-2">
                <span className="font-mono text-xs text-[#BFA98A]">
                  {artwork.accessionNumber}
                </span>
                <button
                  type="button"
                  onClick={() => onInspectArtwork(artwork)}
                  className="px-3 py-1.5 text-xs font-display tracking-wider uppercase bg-[#CA8A04] text-[#1A0F0A] font-semibold rounded-[4px] hover:bg-[#B8780A] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  View Plate
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export function ArtistsView({
  onInspectArtwork,
  initialArtistId,
}: {
  onInspectArtwork: (artwork: ArtworkItem) => void;
  initialArtistId?: string | null;
}) {
  const [selectedId, setSelectedId] = useState(initialArtistId || ARTISTS[0].id);
  const currentArtist = ARTISTS.find((a) => a.id === selectedId) || ARTISTS[0];

  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      <div className="border-b border-[#3D2517] pb-6 space-y-2 max-w-2xl">
        <p className="font-mono text-xs tracking-wider uppercase text-[#CA8A04]">
          Masters & Ateliers
        </p>
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#F5E6D3]">
          Artist Directory & Biographies
        </h1>
        <p className="text-base text-[#BFA98A] leading-relaxed">
          Explore the workshops, historical biographies, and catalogued works behind the museum collection.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <aside className="lg:col-span-4 quest-card overflow-hidden">
          <div className="px-5 py-4 border-b border-[#3D2517] border-t-2 border-t-[#CA8A04]">
            <h2 className="font-display text-sm font-semibold uppercase tracking-wider text-[#F5E6D3]">
              Artist Directory
            </h2>
          </div>
          <ul className="divide-y divide-[#3D2517]">
            {ARTISTS.map((artist) => {
              const isSelected = artist.id === currentArtist.id;
              return (
                <li key={artist.id}>
                  <button
                    type="button"
                    onClick={() => setSelectedId(artist.id)}
                    className={`w-full text-left px-5 py-4 flex items-center gap-3 transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-[#CA8A04]/10 border-r-2 border-r-[#CA8A04]'
                        : 'hover:bg-[#3D2517]'
                    }`}
                  >
                    <User className="w-5 h-5 text-[#CA8A04] shrink-0" aria-hidden="true" />
                    <div className="min-w-0">
                      <p className="font-display text-sm font-semibold text-[#F5E6D3] truncate">
                        {artist.name}
                      </p>
                      <p className="text-xs text-[#BFA98A] truncate">
                        {artist.period} · {artist.lifespan}
                      </p>
                    </div>
                  </button>
                </li>
              );
            })}
          </ul>
        </aside>

        <div className="lg:col-span-8 space-y-6">
          <div className="quest-card border-t-2 border-t-[#CA8A04] p-6 sm:p-8 space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
              <div className="md:col-span-5 aspect-[4/3] rounded-[4px] overflow-hidden border border-[#5C3D2E]">
                <MuseumImage
                  src={currentArtist.imageUrl}
                  alt={currentArtist.name}
                  title={currentArtist.name}
                  className="w-full h-full"
                />
              </div>
              <div className="md:col-span-7 space-y-3">
                <p className="font-mono text-xs text-[#CA8A04] uppercase tracking-wider">
                  Artist Biography · {currentArtist.period}
                </p>
                <h2 className="font-display text-2xl font-bold text-[#F5E6D3]">
                  {currentArtist.name}
                </h2>
                <p className="text-sm text-[#BFA98A]">
                  {currentArtist.lifespan} · {currentArtist.origin}
                </p>
                <p className="text-sm leading-relaxed text-[#F5E6D3]/90">
                  {currentArtist.biography}
                </p>
              </div>
            </div>

            <div className="pt-6 border-t border-[#3D2517] space-y-4">
              <h3 className="font-display text-base font-semibold text-[#F5E6D3]">
                Artist Artwork & Archival Studies
              </h3>
              <div className="divide-y divide-[#3D2517] border border-[#3D2517] rounded-[4px] bg-[#1A0F0A]/50">
                {currentArtist.notableWorks.map((work) => {
                  const matchedArtwork = work.artworkId
                    ? ARTWORKS.find((a) => a.id === work.artworkId)
                    : undefined;
                  return (
                    <div
                      key={work.title}
                      className="px-4 py-3.5 flex flex-wrap items-center justify-between gap-4"
                    >
                      <div>
                        <p className="font-display text-sm font-semibold text-[#F5E6D3]">
                          {work.title}
                        </p>
                        <p className="text-xs text-[#BFA98A]">
                          {work.year} · {work.medium}
                        </p>
                      </div>
                      {matchedArtwork ? (
                        <button
                          type="button"
                          onClick={() => onInspectArtwork(matchedArtwork)}
                          className="px-3 py-1.5 text-xs font-display tracking-wider uppercase border border-[#CA8A04] text-[#CA8A04] rounded-[4px] hover:bg-[#CA8A04]/15 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          Open in Gallery
                        </button>
                      ) : (
                        <span className="font-mono text-xs text-[#BFA98A]">
                          Reference Catalog
                        </span>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function VisitUsView() {
  const [selectedTier, setSelectedTier] = useState('General Admission');
  const [visitDate, setVisitDate] = useState('2026-12-12');
  const [guestCount, setGuestCount] = useState(2);
  const [booked, setBooked] = useState(false);

  const handleBookPass = (e: FormEvent) => {
    e.preventDefault();
    setBooked(true);
  };

  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      <div className="border-b border-[#3D2517] pb-6 space-y-2 max-w-2xl">
        <p className="font-mono text-xs tracking-wider uppercase text-[#CA8A04]">
          Visitor Information
        </p>
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#F5E6D3]">
          Plan Your Visit
        </h1>
        <p className="text-base text-[#BFA98A] leading-relaxed">
          Review opening hours, admission tiers, and transit directions to the Classical Art Museum galleries.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="quest-card border-t-2 border-t-[#CA8A04] p-6 space-y-5">
          <div className="flex items-center gap-2.5">
            <Clock className="w-5 h-5 text-[#CA8A04]" aria-hidden="true" />
            <h2 className="font-display text-lg font-semibold text-[#F5E6D3]">
              Opening Hours
            </h2>
          </div>
          <dl className="divide-y divide-[#3D2517] text-sm">
            {VISIT_INFO.openingHours.map((item) => (
              <div key={item.day} className="py-3 space-y-1">
                <div className="flex justify-between gap-4">
                  <dt className="font-medium text-[#F5E6D3]">{item.day}</dt>
                  <dd className="font-mono text-[#CA8A04] tabular-nums">{item.hours}</dd>
                </div>
                <p className="text-xs text-[#BFA98A]">{item.note}</p>
              </div>
            ))}
          </dl>
        </div>

        <div className="quest-card border-t-2 border-t-[#CA8A04] p-6 space-y-5">
          <div className="flex items-center gap-2.5">
            <Ticket className="w-5 h-5 text-[#CA8A04]" aria-hidden="true" />
            <h2 className="font-display text-lg font-semibold text-[#F5E6D3]">
              Ticket Prices
            </h2>
          </div>
          <dl className="divide-y divide-[#3D2517] text-sm">
            {VISIT_INFO.ticketPrices.map((ticket) => (
              <div key={ticket.tier} className="py-3 space-y-1">
                <div className="flex justify-between gap-4">
                  <dt className="font-medium text-[#F5E6D3]">{ticket.tier}</dt>
                  <dd className="font-mono text-[#CA8A04] font-semibold tabular-nums">
                    {ticket.price}
                  </dd>
                </div>
                <p className="text-xs text-[#BFA98A]">{ticket.detail}</p>
              </div>
            ))}
          </dl>
        </div>

        <div className="quest-card border-t-2 border-t-[#CA8A04] p-6 space-y-5">
          <div className="flex items-center gap-2.5">
            <Compass className="w-5 h-5 text-[#CA8A04]" aria-hidden="true" />
            <h2 className="font-display text-lg font-semibold text-[#F5E6D3]">
              Location & Directions
            </h2>
          </div>
          <div className="space-y-4 text-sm">
            <div className="space-y-1">
              <p className="font-medium text-[#F5E6D3] flex items-center gap-2">
                <MapPin className="w-4 h-4 text-[#CA8A04] shrink-0" aria-hidden="true" />
                {VISIT_INFO.location.address}
              </p>
              <p className="text-xs text-[#BFA98A] pl-6">{VISIT_INFO.location.city}</p>
            </div>
            <div className="pt-3 border-t border-[#3D2517] space-y-1">
              <p className="font-display text-xs uppercase tracking-wider text-[#CA8A04]">
                Public Transit
              </p>
              <p className="text-[#F5E6D3]/90 leading-relaxed">{VISIT_INFO.location.transit}</p>
            </div>
            <div className="pt-3 border-t border-[#3D2517] space-y-1">
              <p className="font-display text-xs uppercase tracking-wider text-[#CA8A04]">
                Accessibility
              </p>
              <p className="text-xs text-[#BFA98A] leading-relaxed">
                {VISIT_INFO.location.accessibility}
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="quest-card p-6 sm:p-8 border-t-2 border-t-[#CA8A04]">
        {booked ? (
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-start gap-3">
              <CheckCircle2 className="w-6 h-6 text-[#22C55E] shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <h3 className="font-display text-lg font-semibold text-[#F5E6D3]">
                  Timed Entry Pass Reserved
                </h3>
                <p className="text-sm text-[#BFA98A]">
                  {guestCount} × {selectedTier} reserved for {visitDate}. Present your confirmation at the East Pavilion Desk.
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setBooked(false)}
              className="px-4 py-2 text-xs font-display tracking-wider uppercase border border-[#CA8A04] text-[#CA8A04] rounded-[4px] hover:bg-[#CA8A04]/15 transition-colors cursor-pointer"
            >
              Modify Pass
            </button>
          </div>
        ) : (
          <form onSubmit={handleBookPass} className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
            <div>
              <label htmlFor="visit-tier" className="block text-sm font-medium text-[#F5E6D3] mb-1.5">
                Admission Tier
              </label>
              <select
                id="visit-tier"
                value={selectedTier}
                onChange={(e) => setSelectedTier(e.target.value)}
                className="w-full h-10 px-3 bg-[#1A0F0A] border border-[#5C3D2E] rounded-[4px] text-[#F5E6D3] focus:outline-none focus:border-[#CA8A04]"
              >
                {VISIT_INFO.ticketPrices.map((t) => (
                  <option key={t.tier} value={t.tier}>
                    {t.tier} ({t.price})
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="visit-date" className="block text-sm font-medium text-[#F5E6D3] mb-1.5">
                Preferred Date
              </label>
              <input
                id="visit-date"
                type="date"
                value={visitDate}
                onChange={(e) => setVisitDate(e.target.value)}
                className="w-full h-10 px-3 bg-[#1A0F0A] border border-[#5C3D2E] rounded-[4px] text-[#F5E6D3] focus:outline-none focus:border-[#CA8A04]"
              />
            </div>
            <div>
              <label htmlFor="visit-guests" className="block text-sm font-medium text-[#F5E6D3] mb-1.5">
                Visitors
              </label>
              <input
                id="visit-guests"
                type="number"
                min={1}
                max={10}
                value={guestCount}
                onChange={(e) => setGuestCount(Math.max(1, Number(e.target.value) || 1))}
                className="w-full h-10 px-3 bg-[#1A0F0A] border border-[#5C3D2E] rounded-[4px] text-[#F5E6D3] tabular-nums focus:outline-none focus:border-[#CA8A04]"
              />
            </div>
            <button
              type="submit"
              className="h-10 px-6 text-sm font-display font-semibold bg-[#CA8A04] text-[#1A0F0A] border border-[#DAA520] rounded-[4px] hover:bg-[#B8780A] transition-colors flex items-center justify-center gap-2 cursor-pointer"
            >
              <Calendar className="w-4 h-4" aria-hidden="true" />
              Reserve Entry
            </button>
          </form>
        )}
      </div>
    </section>
  );
}

export function ContactView() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('Curatorial Inquiry');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSent(true);
  };

  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      <div className="border-b border-[#3D2517] pb-6 space-y-2 max-w-2xl">
        <p className="font-mono text-xs tracking-wider uppercase text-[#CA8A04]">
          Institutional Correspondence
        </p>
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#F5E6D3]">
          Contact Information
        </h1>
        <p className="text-base text-[#BFA98A] leading-relaxed">
          Reach our curatorial archive, visitor services, or academic research desk.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-5 quest-card border-t-2 border-t-[#CA8A04] p-6 space-y-6">
          <h2 className="font-display text-xl font-semibold text-[#F5E6D3]">
            Museum Desks
          </h2>
          <div className="space-y-4 text-sm">
            <div className="flex items-start gap-3">
              <Mail className="w-4 h-4 text-[#CA8A04] mt-1 shrink-0" aria-hidden="true" />
              <div>
                <p className="text-[#BFA98A] text-xs uppercase tracking-wider">Curatorial Desk</p>
                <p className="text-[#F5E6D3]">{CONTACT_INFO.generalEmail}</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Mail className="w-4 h-4 text-[#CA8A04] mt-1 shrink-0" aria-hidden="true" />
              <div>
                <p className="text-[#BFA98A] text-xs uppercase tracking-wider">Press & Archives</p>
                <p className="text-[#F5E6D3]">{CONTACT_INFO.pressEmail}</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Phone className="w-4 h-4 text-[#CA8A04] mt-1 shrink-0" aria-hidden="true" />
              <div>
                <p className="text-[#BFA98A] text-xs uppercase tracking-wider">Telephone</p>
                <p className="text-[#F5E6D3] font-mono tabular-nums">{CONTACT_INFO.phone}</p>
                <p className="text-xs text-[#BFA98A] mt-0.5">{CONTACT_INFO.deskHours}</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <MapPin className="w-4 h-4 text-[#CA8A04] mt-1 shrink-0" aria-hidden="true" />
              <div>
                <p className="text-[#BFA98A] text-xs uppercase tracking-wider">Address</p>
                <p className="text-[#F5E6D3]">{CONTACT_INFO.address}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 quest-card border-t-2 border-t-[#CA8A04] p-6 sm:p-8">
          {sent ? (
            <div className="py-8 text-center space-y-4">
              <CheckCircle2 className="w-10 h-10 text-[#22C55E] mx-auto" aria-hidden="true" />
              <h2 className="font-display text-xl font-semibold text-[#F5E6D3]">
                Correspondence Received
              </h2>
              <p className="text-sm text-[#BFA98A] max-w-md mx-auto leading-relaxed">
                Thank you, {name}. Your message regarding {subject} has been routed to our museum staff. We respond within two business days.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSent(false);
                  setMessage('');
                }}
                className="px-5 py-2 text-xs font-display tracking-wider uppercase border border-[#CA8A04] text-[#CA8A04] rounded-[4px] hover:bg-[#CA8A04]/15 transition-colors cursor-pointer"
              >
                Send Another Inquiry
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <h2 className="font-display text-xl font-semibold text-[#F5E6D3]">
                Send an Inquiry
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="contact-name" className="block text-sm font-medium text-[#F5E6D3] mb-1.5">
                    Full Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    className="w-full h-10 px-3 bg-[#1A0F0A] border border-[#5C3D2E] rounded-[4px] text-[#F5E6D3] placeholder-[#BFA98A]/60 focus:outline-none focus:border-[#CA8A04]"
                  />
                </div>
                <div>
                  <label htmlFor="contact-email" className="block text-sm font-medium text-[#F5E6D3] mb-1.5">
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@domain.com"
                    className="w-full h-10 px-3 bg-[#1A0F0A] border border-[#5C3D2E] rounded-[4px] text-[#F5E6D3] placeholder-[#BFA98A]/60 focus:outline-none focus:border-[#CA8A04]"
                  />
                </div>
              </div>
              <div>
                <label htmlFor="contact-subject" className="block text-sm font-medium text-[#F5E6D3] mb-1.5">
                  Department
                </label>
                <select
                  id="contact-subject"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className="w-full h-10 px-3 bg-[#1A0F0A] border border-[#5C3D2E] rounded-[4px] text-[#F5E6D3] focus:outline-none focus:border-[#CA8A04]"
                >
                  <option value="Curatorial Inquiry">Curatorial Inquiry</option>
                  <option value="Group & School Visits">Group & School Visits</option>
                  <option value="Archival Research Access">Archival Research Access</option>
                  <option value="Press & Photography">Press & Photography</option>
                </select>
              </div>
              <div>
                <label htmlFor="contact-message" className="block text-sm font-medium text-[#F5E6D3] mb-1.5">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Write your inquiry..."
                  className="w-full p-3 bg-[#1A0F0A] border border-[#5C3D2E] rounded-[4px] text-[#F5E6D3] placeholder-[#BFA98A]/60 focus:outline-none focus:border-[#CA8A04]"
                />
              </div>
              <button
                type="submit"
                className="px-6 py-2.5 text-sm font-display font-semibold bg-[#CA8A04] text-[#1A0F0A] border border-[#DAA520] rounded-[4px] hover:bg-[#B8780A] transition-colors cursor-pointer"
              >
                Send Message
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
