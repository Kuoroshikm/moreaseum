import {useRef, useState} from 'react';
import {ArrowRight, Calendar, ChevronRight, Menu, X} from 'lucide-react';
import {
  ABOUT_MUSEUM_QUOTE,
  ARTWORKS,
  ArtworkItem,
  CollectionPeriod,
  ExhibitionStatus,
  HERO_IMAGE,
  PageSection,
  UPCOMING_EVENTS,
  UpcomingEventItem,
  VISIT_INFO,
} from './data/museumData';
import {MuseumImage} from './components/MuseumImage';
import {AboutDialog} from './components/AboutDialog';
import {ArtworkDialog} from './components/ArtworkDialog';
import {EventRsvpDialog} from './components/EventRsvpDialog';
import {
  ArtistsView,
  CollectionsView,
  ContactView,
  ExhibitionsView,
  VisitUsView,
} from './components/SitemapViews';

export function App() {
  const [activeView, setActiveView] = useState<PageSection>('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [aboutOpen, setAboutOpen] = useState(false);
  const [aboutTab, setAboutTab] = useState('story');

  const [inspectedArtwork, setInspectedArtwork] = useState<ArtworkItem | null>(null);
  const [rsvpEvent, setRsvpEvent] = useState<UpcomingEventItem | null>(null);

  const [featuredArtworkId, setFeaturedArtworkId] = useState<string>('roman-fresco');
  const [exhibitionInitialStatus, setExhibitionInitialStatus] = useState<'All' | ExhibitionStatus>('All');
  const [collectionInitialPeriod, setCollectionInitialPeriod] = useState<'All' | CollectionPeriod>('All');
  const [selectedArtistId, setSelectedArtistId] = useState<string | null>(null);

  const featuredSectionRef = useRef<HTMLElement | null>(null);

  const featuredArtwork =
    ARTWORKS.find((item) => item.id === featuredArtworkId) || ARTWORKS[1];
  const introArtwork = ARTWORKS.find((item) => item.id === 'renaissance-venus') || ARTWORKS[2];

  const navigateTo = (view: PageSection) => {
    setActiveView(view);
    setMobileMenuOpen(false);
    window.scrollTo({top: 0, behavior: 'smooth'});
  };

  const openAbout = (tab = 'story') => {
    setAboutTab(tab);
    setAboutOpen(true);
    setMobileMenuOpen(false);
  };

  const handleExploreExhibition = () => {
    if (activeView !== 'home') {
      setActiveView('home');
      setTimeout(() => {
        featuredSectionRef.current?.scrollIntoView({behavior: 'smooth'});
      }, 60);
    } else {
      featuredSectionRef.current?.scrollIntoView({behavior: 'smooth'});
    }
  };

  const handleOpenExhibitionsStatus = (status: 'All' | ExhibitionStatus) => {
    setExhibitionInitialStatus(status);
    navigateTo('exhibitions');
  };

  const handleOpenCollectionPeriod = (period: 'All' | CollectionPeriod) => {
    setCollectionInitialPeriod(period);
    navigateTo('collections');
  };

  const handleSelectArtist = (artistId: string) => {
    setSelectedArtistId(artistId);
    navigateTo('artists');
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#1A0F0A] text-[#F5E6D3]">
      <header className="sticky top-0 z-40 bg-[#1A0F0A]/95 backdrop-blur-md border-b border-[#5C3D2E]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
          <button
            type="button"
            onClick={() => navigateTo('home')}
            className="font-display text-lg sm:text-xl font-bold tracking-wide text-[#F5E6D3] hover:text-[#CA8A04] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Classical Art Museum
          </button>

          <nav
            className="hidden md:flex items-center gap-7 text-sm font-medium text-[#BFA98A]"
            aria-label="Primary navigation"
          >
            <button
              type="button"
              onClick={() => openAbout('story')}
              className="hover:text-[#F5E6D3] hover:underline underline-offset-8 decoration-[#CA8A04] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              About Us
            </button>
            <button
              type="button"
              onClick={() => handleOpenExhibitionsStatus('All')}
              className={`hover:text-[#F5E6D3] hover:underline underline-offset-8 decoration-[#CA8A04] transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeView === 'exhibitions' ? 'text-[#CA8A04] underline' : ''
              }`}
            >
              Exhibitions
            </button>
            <button
              type="button"
              onClick={() => handleOpenCollectionPeriod('All')}
              className={`hover:text-[#F5E6D3] hover:underline underline-offset-8 decoration-[#CA8A04] transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeView === 'collections' ? 'text-[#CA8A04] underline' : ''
              }`}
            >
              Collections
            </button>
            <button
              type="button"
              onClick={() => navigateTo('artists')}
              className={`hover:text-[#F5E6D3] hover:underline underline-offset-8 decoration-[#CA8A04] transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeView === 'artists' ? 'text-[#CA8A04] underline' : ''
              }`}
            >
              Artists
            </button>
            <button
              type="button"
              onClick={() => navigateTo('contact')}
              className={`hover:text-[#F5E6D3] hover:underline underline-offset-8 decoration-[#CA8A04] transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeView === 'contact' ? 'text-[#CA8A04] underline' : ''
              }`}
            >
              Contact
            </button>
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => navigateTo('visit')}
              className="hidden sm:inline-flex items-center justify-center px-5 py-2 text-xs font-display font-semibold tracking-wider uppercase bg-[#CA8A04] text-[#1A0F0A] border border-[#DAA520] rounded-[4px] hover:bg-[#B8780A] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Visit Us
            </button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileMenuOpen}
              className="md:hidden min-w-[44px] min-h-[44px] flex items-center justify-center rounded-[4px] border border-[#5C3D2E] text-[#F5E6D3] hover:border-[#CA8A04] cursor-pointer"
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5" aria-hidden="true" />
              ) : (
                <Menu className="w-5 h-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden bg-[#2C1A10] border-t border-[#5C3D2E] px-4 py-4 space-y-2">
            <button
              type="button"
              onClick={() => navigateTo('home')}
              className="w-full text-left px-3 py-2.5 text-sm font-display text-[#F5E6D3] hover:bg-[#3D2517] rounded-[4px] cursor-pointer"
            >
              Home
            </button>
            <button
              type="button"
              onClick={() => openAbout('story')}
              className="w-full text-left px-3 py-2.5 text-sm font-display text-[#F5E6D3] hover:bg-[#3D2517] rounded-[4px] cursor-pointer"
            >
              About Us
            </button>
            <button
              type="button"
              onClick={() => handleOpenExhibitionsStatus('All')}
              className="w-full text-left px-3 py-2.5 text-sm font-display text-[#F5E6D3] hover:bg-[#3D2517] rounded-[4px] cursor-pointer"
            >
              Exhibitions
            </button>
            <button
              type="button"
              onClick={() => handleOpenCollectionPeriod('All')}
              className="w-full text-left px-3 py-2.5 text-sm font-display text-[#F5E6D3] hover:bg-[#3D2517] rounded-[4px] cursor-pointer"
            >
              Collections
            </button>
            <button
              type="button"
              onClick={() => navigateTo('artists')}
              className="w-full text-left px-3 py-2.5 text-sm font-display text-[#F5E6D3] hover:bg-[#3D2517] rounded-[4px] cursor-pointer"
            >
              Artists
            </button>
            <button
              type="button"
              onClick={() => navigateTo('contact')}
              className="w-full text-left px-3 py-2.5 text-sm font-display text-[#F5E6D3] hover:bg-[#3D2517] rounded-[4px] cursor-pointer"
            >
              Contact
            </button>
            <button
              type="button"
              onClick={() => navigateTo('visit')}
              className="w-full text-center mt-2 px-4 py-2.5 text-xs font-display font-semibold tracking-wider uppercase bg-[#CA8A04] text-[#1A0F0A] rounded-[4px] cursor-pointer"
            >
              Visit Us
            </button>
          </div>
        )}
      </header>

      <main className="flex-1">
        {activeView === 'home' && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-12 sm:space-y-16">
            <section
              aria-label="Hero Section"
              className="relative overflow-hidden rounded-[4px] border border-[#5C3D2E] quest-card min-h-[460px] sm:min-h-[540px] flex items-center"
            >
              <img
                src={HERO_IMAGE.url}
                alt={HERO_IMAGE.alt}
                referrerPolicy="no-referrer"
                className="absolute inset-0 w-full h-full object-cover object-center"
              />
              <div
                className="absolute inset-0 bg-gradient-to-r from-[#1A0F0A]/92 via-[#1A0F0A]/75 to-[#1A0F0A]/25"
                aria-hidden="true"
              />

              <div className="relative z-10 w-full p-6 sm:p-10 lg:p-14">
                <div className="max-w-md space-y-6">
                  <div className="bg-[#2C1A10]/90 backdrop-blur-sm border border-[#5C3D2E] border-t-2 border-t-[#CA8A04] rounded-[4px] p-6 sm:p-8 space-y-4">
                    <p className="font-mono text-xs tracking-wider uppercase text-[#CA8A04]">
                      Permanent & Curated Galleries
                    </p>
                    <h1
                      className="font-display text-3xl sm:text-4xl lg:text-[40px] font-bold leading-[1.15] text-[#F5E6D3]"
                      style={{textWrap: 'balance'}}
                    >
                      Preserving History, Celebrating Timeless Beauty
                    </h1>
                    <p className="text-sm sm:text-base leading-relaxed text-[#BFA98A]">
                      Masterpieces from Greek, Roman, Renaissance, and Baroque antiquity curated in stillness and elegance.
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={handleExploreExhibition}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-7 py-3.5 text-sm sm:text-base font-display font-semibold tracking-wider uppercase bg-[#CA8A04] text-[#1A0F0A] border border-[#DAA520] rounded-[4px] hover:bg-[#B8780A] quest-gold-glow transition-all cursor-pointer whitespace-nowrap"
                  >
                    Explore Exhibition
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </section>

            <section
              aria-label="Museum Introduction"
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch"
            >
              <div className="lg:col-span-5 quest-card border-t-2 border-t-[#CA8A04] p-6 sm:p-8 flex flex-col justify-between space-y-6">
                <div className="space-y-4">
                  <p className="font-mono text-xs tracking-wider uppercase text-[#CA8A04]">
                    Museum Introduction
                  </p>
                  <h2
                    className="font-display text-2xl sm:text-3xl font-semibold text-[#F5E6D3] leading-tight"
                    style={{textWrap: 'balance'}}
                  >
                    A Quiet Dialogue Across Two Millennia
                  </h2>
                  <p className="text-base leading-[1.7] text-[#F5E6D3]/90">
                    {ABOUT_MUSEUM_QUOTE.split('\n')[0]}
                  </p>
                  <p className="text-sm italic text-[#CA8A04]">
                    {ABOUT_MUSEUM_QUOTE.split('\n')[1]}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#3D2517] flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => openAbout('story')}
                    className="px-5 py-2.5 text-xs font-display font-semibold tracking-wider uppercase bg-[#CA8A04] text-[#1A0F0A] border border-[#DAA520] rounded-[4px] hover:bg-[#B8780A] transition-colors cursor-pointer whitespace-nowrap"
                  >
                    About Dialog
                  </button>
                  <button
                    type="button"
                    onClick={() => openAbout('history')}
                    className="px-4 py-2.5 text-xs font-display tracking-wider uppercase border border-[#5C3D2E] text-[#BFA98A] rounded-[4px] hover:text-[#F5E6D3] hover:border-[#CA8A04] transition-colors cursor-pointer whitespace-nowrap"
                  >
                    History & Mission
                  </button>
                </div>
              </div>

              <div className="lg:col-span-7 quest-card quest-card-interactive overflow-hidden flex flex-col">
                <button
                  type="button"
                  onClick={() => setInspectedArtwork(introArtwork)}
                  className="group relative flex-1 min-h-[280px] sm:min-h-[340px] w-full text-left cursor-pointer"
                  aria-label={`Inspect ${introArtwork.title}`}
                >
                  <MuseumImage
                    src={introArtwork.imageUrl}
                    alt={introArtwork.title}
                    title={introArtwork.title}
                    className="w-full h-full"
                    imgClassName="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </button>
                <div className="px-6 py-4 bg-[#2C1A10] border-t border-[#3D2517] flex flex-wrap items-center justify-between gap-2">
                  <p className="text-xs italic text-[#BFA98A]">
                    Fig. 1 — {introArtwork.title} ({introArtwork.period}, {introArtwork.date})
                  </p>
                  <button
                    type="button"
                    onClick={() => setInspectedArtwork(introArtwork)}
                    className="text-xs font-display tracking-wider uppercase text-[#CA8A04] hover:underline cursor-pointer"
                  >
                    Inspect Plate
                  </button>
                </div>
              </div>
            </section>

            <section
              ref={featuredSectionRef}
              aria-label="Featured Exhibitions and Art Gallery"
              className="space-y-8"
            >
              <div className="quest-card border-t-2 border-t-[#CA8A04] px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <h2 className="font-display text-lg sm:text-xl font-semibold tracking-wider uppercase text-[#F5E6D3]">
                  Featured Exhibitions
                </h2>
                <div
                  className="flex flex-wrap items-center gap-2"
                  role="tablist"
                  aria-label="Select featured gallery period"
                >
                  {ARTWORKS.map((art) => {
                    const isSelected = art.id === featuredArtwork.id;
                    return (
                      <button
                        key={art.id}
                        type="button"
                        role="tab"
                        aria-selected={isSelected}
                        onClick={() => setFeaturedArtworkId(art.id)}
                        className={`px-3.5 py-1.5 text-xs font-display tracking-wider uppercase rounded-[2px] transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                          isSelected
                            ? 'bg-[#CA8A04] text-[#1A0F0A] font-semibold'
                            : 'bg-[#1A0F0A]/70 text-[#BFA98A] border border-[#5C3D2E] hover:text-[#F5E6D3] hover:border-[#CA8A04]/60'
                        }`}
                      >
                        {art.period}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                <div className="lg:col-span-7 quest-card quest-card-interactive overflow-hidden">
                  <button
                    type="button"
                    onClick={() => setInspectedArtwork(featuredArtwork)}
                    className="group w-full aspect-[16/10] block text-left cursor-pointer"
                    aria-label={`Inspect featured artwork ${featuredArtwork.title}`}
                  >
                    <MuseumImage
                      src={featuredArtwork.imageUrl}
                      alt={featuredArtwork.title}
                      title={featuredArtwork.title}
                      className="w-full h-full"
                      imgClassName="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  </button>
                </div>

                <div className="lg:col-span-5 quest-card p-6 sm:p-8 space-y-5">
                  <div className="space-y-2">
                    <p className="font-mono text-xs text-[#CA8A04] tracking-wider uppercase">
                      {featuredArtwork.accessionNumber} · {featuredArtwork.period}
                    </p>
                    <h3 className="font-display text-2xl font-semibold text-[#F5E6D3]">
                      {featuredArtwork.title}
                    </h3>
                    <p className="text-sm text-[#BFA98A]">
                      {featuredArtwork.artist} · {featuredArtwork.date}
                    </p>
                  </div>

                  <p className="text-base leading-relaxed text-[#F5E6D3]/90">
                    {featuredArtwork.summary}
                  </p>
                  <p className="text-sm leading-relaxed text-[#BFA98A]">
                    {featuredArtwork.curatorialNote}
                  </p>

                  <div className="pt-4 border-t border-[#3D2517] flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() => setInspectedArtwork(featuredArtwork)}
                      className="px-5 py-2.5 text-xs font-display font-semibold tracking-wider uppercase bg-[#CA8A04] text-[#1A0F0A] border border-[#DAA520] rounded-[4px] hover:bg-[#B8780A] transition-colors cursor-pointer"
                    >
                      Inspect Accession
                    </button>
                    <button
                      type="button"
                      onClick={() => handleOpenExhibitionsStatus('Current')}
                      className="px-4 py-2.5 text-xs font-display tracking-wider uppercase border border-[#CA8A04] text-[#CA8A04] rounded-[4px] hover:bg-[#CA8A04]/15 transition-colors cursor-pointer"
                    >
                      All Exhibitions
                    </button>
                  </div>
                </div>
              </div>

              <div className="space-y-4 pt-2">
                <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#3D2517] pb-3">
                  <div>
                    <h3 className="font-display text-lg font-semibold text-[#F5E6D3]">
                      Art Gallery Collection
                    </h3>
                    <p className="text-xs text-[#BFA98A]">
                      Select any work below to view full curatorial provenance and archival dimensions
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleOpenCollectionPeriod('All')}
                    className="inline-flex items-center gap-1 text-xs font-display tracking-wider uppercase text-[#CA8A04] hover:underline cursor-pointer"
                  >
                    Full Collection
                    <ChevronRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {ARTWORKS.map((artwork) => (
                    <article
                      key={artwork.id}
                      className="quest-card quest-card-interactive overflow-hidden flex flex-col"
                    >
                      <button
                        type="button"
                        onClick={() => setInspectedArtwork(artwork)}
                        className="group aspect-[4/3] w-full overflow-hidden border-b border-[#3D2517] cursor-pointer text-left"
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
                      <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
                        <div className="space-y-1.5">
                          <p className="font-mono text-xs text-[#CA8A04]">
                            {artwork.period} · {artwork.date}
                          </p>
                          <h4 className="font-display text-base font-semibold text-[#F5E6D3]">
                            {artwork.title}
                          </h4>
                          <p className="text-xs text-[#BFA98A] line-clamp-2">
                            {artwork.summary}
                          </p>
                        </div>
                        <div className="pt-3 border-t border-[#3D2517] flex items-center justify-between text-xs">
                          <span className="font-mono text-[#BFA98A]">
                            {artwork.imageFilename}
                          </span>
                          <button
                            type="button"
                            onClick={() => setInspectedArtwork(artwork)}
                            className="font-display uppercase tracking-wider text-[#CA8A04] hover:underline cursor-pointer"
                          >
                            View
                          </button>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            </section>

            <section aria-label="Upcoming Events" className="space-y-8">
              <div className="quest-card border-t-2 border-t-[#CA8A04] px-6 py-4 flex items-center justify-between gap-4">
                <h2 className="font-display text-lg sm:text-xl font-semibold tracking-wider uppercase text-[#F5E6D3]">
                  Upcoming Event
                </h2>
                <button
                  type="button"
                  onClick={() => handleOpenExhibitionsStatus('Upcoming')}
                  className="text-xs font-display tracking-wider uppercase text-[#CA8A04] hover:underline cursor-pointer whitespace-nowrap"
                >
                  Upcoming Calendar
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 items-start">
                {UPCOMING_EVENTS.map((evt) => (
                  <div key={evt.id} className="contents">
                    <div className="quest-card quest-card-interactive overflow-hidden">
                      <button
                        type="button"
                        onClick={() => setRsvpEvent(evt)}
                        className="group block w-full aspect-[4/3] overflow-hidden cursor-pointer"
                        aria-label={`Reserve seat for ${evt.title}`}
                      >
                        <MuseumImage
                          src={evt.imageUrl}
                          alt={evt.title}
                          title={evt.title}
                          className="w-full h-full"
                          imgClassName="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                        />
                      </button>
                    </div>

                    <div className="quest-card p-5 space-y-3 border-t-2 border-t-[#5C3D2E]">
                      <div className="flex items-center gap-2 font-mono text-xs text-[#CA8A04]">
                        <Calendar className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{evt.date}</span>
                      </div>
                      <h3 className="font-display text-base font-semibold text-[#F5E6D3]">
                        {evt.title}
                      </h3>
                      <p className="text-sm leading-relaxed text-[#BFA98A]">
                        {evt.shortText}
                      </p>
                      <div className="pt-2 flex items-center justify-between gap-2">
                        <span className="text-xs text-[#BFA98A] tabular-nums">
                          {evt.time}
                        </span>
                        <button
                          type="button"
                          onClick={() => setRsvpEvent(evt)}
                          className="px-3.5 py-1.5 text-xs font-display font-semibold tracking-wider uppercase bg-transparent border border-[#CA8A04] text-[#CA8A04] rounded-[4px] hover:bg-[#CA8A04]/15 transition-colors cursor-pointer whitespace-nowrap"
                        >
                          Reserve Seat
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>
        )}

        {activeView === 'exhibitions' && (
          <ExhibitionsView
            key={exhibitionInitialStatus}
            onInspectArtwork={setInspectedArtwork}
            initialStatus={exhibitionInitialStatus}
          />
        )}
        {activeView === 'collections' && (
          <CollectionsView
            key={collectionInitialPeriod}
            onInspectArtwork={setInspectedArtwork}
            initialPeriod={collectionInitialPeriod}
          />
        )}
        {activeView === 'artists' && (
          <ArtistsView
            key={selectedArtistId || 'default'}
            onInspectArtwork={setInspectedArtwork}
            initialArtistId={selectedArtistId}
          />
        )}
        {activeView === 'visit' && <VisitUsView />}
        {activeView === 'contact' && <ContactView />}
      </main>

      <footer className="bg-[#2C1A10] border-t border-[#5C3D2E] mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8">
            <div className="lg:col-span-2 space-y-3">
              <button
                type="button"
                onClick={() => navigateTo('home')}
                className="font-display text-xl font-bold text-[#F5E6D3] hover:text-[#CA8A04] transition-colors cursor-pointer text-left"
              >
                Classical Art Museum
              </button>
              <p className="text-sm text-[#BFA98A] leading-relaxed max-w-sm">
                Preserving history, celebrating timeless beauty. Greek, Roman, Renaissance, and Baroque masterworks open to the public.
              </p>
              <p className="font-mono text-xs text-[#CA8A04] pt-1">
                {VISIT_INFO.openingHours[0].day}: {VISIT_INFO.openingHours[0].hours}
              </p>
            </div>

            <div className="space-y-3">
              <h3 className="font-display text-xs font-semibold uppercase tracking-wider text-[#CA8A04]">
                About Us
              </h3>
              <ul className="space-y-2 text-sm text-[#BFA98A]">
                <li>
                  <button type="button" onClick={() => openAbout('story')} className="hover:text-[#F5E6D3] cursor-pointer">
                    Our Story
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => openAbout('history')} className="hover:text-[#F5E6D3] cursor-pointer">
                    History
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => openAbout('vision')} className="hover:text-[#F5E6D3] cursor-pointer">
                    Vision & Mission
                  </button>
                </li>
              </ul>
            </div>

            <div className="space-y-3">
              <h3 className="font-display text-xs font-semibold uppercase tracking-wider text-[#CA8A04]">
                Exhibitions
              </h3>
              <ul className="space-y-2 text-sm text-[#BFA98A]">
                <li>
                  <button type="button" onClick={() => handleOpenExhibitionsStatus('Current')} className="hover:text-[#F5E6D3] cursor-pointer">
                    Current Exhibitions
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => handleOpenExhibitionsStatus('Upcoming')} className="hover:text-[#F5E6D3] cursor-pointer">
                    Upcoming Exhibitions
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => handleOpenExhibitionsStatus('Past')} className="hover:text-[#F5E6D3] cursor-pointer">
                    Past Exhibitions
                  </button>
                </li>
              </ul>
            </div>

            <div className="space-y-3">
              <h3 className="font-display text-xs font-semibold uppercase tracking-wider text-[#CA8A04]">
                Collections
              </h3>
              <ul className="space-y-2 text-sm text-[#BFA98A]">
                <li>
                  <button type="button" onClick={() => handleOpenCollectionPeriod('Greek Art')} className="hover:text-[#F5E6D3] cursor-pointer">
                    Greek Art
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => handleOpenCollectionPeriod('Roman Art')} className="hover:text-[#F5E6D3] cursor-pointer">
                    Roman Art
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => handleOpenCollectionPeriod('Renaissance Art')} className="hover:text-[#F5E6D3] cursor-pointer">
                    Renaissance Art
                  </button>
                </li>
              </ul>
            </div>

            <div className="space-y-3">
              <h3 className="font-display text-xs font-semibold uppercase tracking-wider text-[#CA8A04]">
                Visit & Artists
              </h3>
              <ul className="space-y-2 text-sm text-[#BFA98A]">
                <li>
                  <button type="button" onClick={() => navigateTo('visit')} className="hover:text-[#F5E6D3] cursor-pointer">
                    Hours, Tickets & Map
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => navigateTo('artists')} className="hover:text-[#F5E6D3] cursor-pointer">
                    Artist Directory
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => navigateTo('contact')} className="hover:text-[#F5E6D3] cursor-pointer">
                    Contact Information
                  </button>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-6 border-t border-[#3D2517] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#BFA98A]">
            <p>© 2026 Classical Art Museum. All rights reserved.</p>
            <p>{VISIT_INFO.location.address}</p>
          </div>
        </div>
      </footer>

      <AboutDialog
        isOpen={aboutOpen}
        onClose={() => setAboutOpen(false)}
        initialTab={aboutTab}
        onNavigate={(section) => navigateTo(section)}
      />

      <ArtworkDialog
        artwork={inspectedArtwork}
        onClose={() => setInspectedArtwork(null)}
        onSelectArtist={handleSelectArtist}
      />

      <EventRsvpDialog
        event={rsvpEvent}
        onClose={() => setRsvpEvent(null)}
      />
    </div>
  );
}

export default App;
