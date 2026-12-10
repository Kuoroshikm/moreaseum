export type CollectionPeriod = 'Greek Art' | 'Roman Art' | 'Renaissance Art';
export type ExhibitionStatus = 'Current' | 'Upcoming' | 'Past';
export type PageSection = 'home' | 'exhibitions' | 'collections' | 'artists' | 'visit' | 'contact';

export interface ArtworkItem {
  id: string;
  accessionNumber: string;
  title: string;
  period: CollectionPeriod;
  artist: string;
  artistId: string;
  date: string;
  medium: string;
  dimensions: string;
  galleryWing: string;
  provenance: string;
  imageUrl: string;
  imageFilename: string;
  summary: string;
  curatorialNote: string;
  rarity: 'Masterpiece' | 'Rare Artifact' | 'Archival Study';
}

export interface ExhibitionItem {
  id: string;
  status: ExhibitionStatus;
  title: string;
  subtitle: string;
  dates: string;
  galleryHall: string;
  periodFocus: CollectionPeriod | 'Classical & Baroque';
  imageUrl: string;
  summary: string;
  curator: string;
  featuredArtworkId: string;
}

export interface UpcomingEventItem {
  id: string;
  title: string;
  date: string;
  time: string;
  location: string;
  speaker: string;
  imageUrl: string;
  shortText: string;
  description: string;
  seatsAvailable: number;
}

export interface ArtistProfile {
  id: string;
  name: string;
  lifespan: string;
  origin: string;
  period: CollectionPeriod | 'Baroque & Classical';
  specialty: string;
  biography: string;
  notableWorks: {
    title: string;
    year: string;
    medium: string;
    artworkId?: string;
  }[];
  imageUrl: string;
}

export const HERO_IMAGE = {
  url: '/assets/aistudio/hero_header_image_dc543d35.jpg',
  filename: 'hero_header_image_dc543d35.jpg',
  alt: 'Grand Crimson Salon Gallery featuring gilded classical portraits and curated museum signage',
  caption: 'Fig. 0 — The Grand Crimson Gallery, East Pavilion',
};

export const ABOUT_MUSEUM_QUOTE =
  'Classical Art Museum is a space dedicated to preserving and showcasing the timeless beauty of classical art. Featuring masterpieces from Greek, Roman, Renaissance, and Baroque periods, our museum connects art, history, and culture through simplicity and elegance.\nPreserving history, celebrating timeless beauty.';

export const ABOUT_CHAPTERS = [
  {
    id: 'story',
    label: 'Our Story',
    title: 'A Sanctuary for Timeless Craft',
    content:
      'Classical Art Museum is a space dedicated to preserving and showcasing the timeless beauty of classical art. Featuring masterpieces from Greek, Roman, Renaissance, and Baroque periods, our museum connects art, history, and culture through simplicity and elegance.',
    detail:
      'Founded by scholars, conservationists, and patrons of antiquity, our galleries are arranged chronologically so visitors trace how proportion, light, and mythic storytelling evolved across two millennia.',
  },
  {
    id: 'history',
    label: 'History',
    title: 'From Private Cabinet to Public Archive',
    content:
      'Established in 1924 with an inaugural bequest of Attic ceramics and Roman wall-painting fragments, the museum expanded in 1968 to house Florentine tempera works and Northern Baroque portraiture.',
    detail:
      'Every piece in the permanent collection undergoes non-invasive pigment spectroscopy and climate-controlled preservation inside our conservation vaults.',
  },
  {
    id: 'vision',
    label: 'Vision & Mission',
    title: 'Preserving History, Celebrating Timeless Beauty',
    content:
      'Our mission is to make classical antiquity and Renaissance humanism accessible to contemporary audiences without diluting scholarly rigor.',
    detail:
      'Through open archival access, public lectures, and quiet gallery spaces, we safeguard cultural memory for future generations.',
  },
];

export const ARTWORKS: ArtworkItem[] = [
  {
    id: 'greek-phalanx',
    accessionNumber: 'ACC. 1924.01.08',
    title: 'Hoplites in Phalanx Formation',
    period: 'Greek Art',
    artist: 'Attic Black-Figure Workshop (Exekias Circle)',
    artistId: 'exekias-workshop',
    date: 'c. 540 BCE',
    medium: 'Terracotta slip-painted frieze after Attic black-figure amphora',
    dimensions: '64.5 × 112.0 cm',
    galleryWing: 'Hall I · Archaic & Classical Greece',
    provenance: 'Excavated near Vulci, Etruria; acquired by Classical Art Museum Endowment, 1924.',
    imageUrl: '/assets/aistudio/greek_art_picture_931afe9e.jpg',
    imageFilename: 'greek_art_picture_931afe9e.jpg',
    summary:
      'Four armored Greek hoplites locked in rhythmic combat beneath a geometric meander border, centered around a Gorgoneion shield.',
    curatorialNote:
      'Notice the incised anatomical spirals and disciplined symmetry framing the central Gorgon emblem. The juxtaposition of deep iron-oxide black slip against warm terracotta clay embodies the zenith of Archaic Athenian draftsmanship.',
    rarity: 'Masterpiece',
  },
  {
    id: 'roman-fresco',
    accessionNumber: 'ACC. 1931.04.19',
    title: 'Mythological Court & Apollo Fresco',
    period: 'Roman Art',
    artist: 'Campanian Workshop of the Fourth Style',
    artistId: 'campanian-master',
    date: 'c. 65 CE',
    medium: 'Buon fresco plaster pigment on volcanic mortar',
    dimensions: '148.0 × 136.0 cm',
    galleryWing: 'Hall II · Imperial Roman Villas',
    provenance: 'Pompeian domestic triclinium collection; restored and catalogued 1931.',
    imageUrl: '/assets/aistudio/roman_art_picture_2244dbbb.jpg',
    imageFilename: 'roman_art_picture_2244dbbb.jpg',
    summary:
      'A richly preserved Roman mural uniting sculptural musculature, theatrical drapery, and architectural depth in mineral ochre and Egyptian blue.',
    curatorialNote:
      'Painted shortly before the eruption of Vesuvius, the composition balances Hellenistic dramatic gesture with Roman domestic storytelling. Subtle fracture lines reflect authentic lime-plaster aging preserved by our curatorial conservation team.',
    rarity: 'Rare Artifact',
  },
  {
    id: 'renaissance-venus',
    accessionNumber: 'ACC. 1952.09.03',
    title: 'The Birth of Venus',
    period: 'Renaissance Art',
    artist: 'Sandro Botticelli (Workshop & Study Archive)',
    artistId: 'sandro-botticelli',
    date: 'c. 1485 CE',
    medium: 'Tempera and gilded highlights on prepared linen canvas',
    dimensions: '172.5 × 278.5 cm',
    galleryWing: 'Hall III · Florentine Quattrocento',
    provenance: 'Medici Villa inventory tradition; curated archival edition acquired 1952.',
    imageUrl: '/assets/aistudio/renaissance_art_6291ce07.jpg',
    imageFilename: 'renaissance_art_6291ce07.jpg',
    summary:
      'Venus emerges from sea foam upon a scalloped shell, propelled by Zephyr and greeted on shore by the Hora of Spring.',
    curatorialNote:
      'A cornerstone of Early Renaissance humanism, the painting synthesizes classical Greek sculptural poise with poetic linear grace. Gold leaf accents along the drapery and hair catch ambient gallery light as originally intended.',
    rarity: 'Masterpiece',
  },
];

export const EXHIBITIONS: ExhibitionItem[] = [
  {
    id: 'exh-current-antiquity',
    status: 'Current',
    title: 'Marble, Myth & Tempera: Echoes of Antiquity',
    subtitle: 'Dialogue Between Greek Form, Roman Fresco, and Renaissance Rebirth',
    dates: 'October 12, 2026 — March 28, 2027',
    galleryHall: 'East Wing · Halls I–III',
    periodFocus: 'Renaissance Art',
    imageUrl: '/assets/aistudio/renaissance_art_6291ce07.jpg',
    summary:
      'Tracing how fifteenth-century Florentine masters rediscovered ancient Greek symmetry and Roman narrative frescoes to forge the Renaissance ideal.',
    curator: 'Dr. Helena Vance, Senior Curator of Classical Antiquities',
    featuredArtworkId: 'renaissance-venus',
  },
  {
    id: 'exh-current-pompeii',
    status: 'Current',
    title: 'Walls of Pompeii: Mineral Pigments of Rome',
    subtitle: 'Pigment Analysis & Conservation of First-Century Murals',
    dates: 'September 4, 2026 — February 14, 2027',
    galleryHall: 'Hall II · Imperial Roman Villas',
    periodFocus: 'Roman Art',
    imageUrl: '/assets/aistudio/roman_art_picture_2244dbbb.jpg',
    summary:
      'An intimate examination of Roman fresco technique, showcasing cinnabar reds, ochre golds, and restored architectural illusions.',
    curator: 'Prof. Marcus Aurelian, Classical Conservation Fellow',
    featuredArtworkId: 'roman-fresco',
  },
  {
    id: 'exh-upcoming-phalanx',
    status: 'Upcoming',
    title: 'Bronze, Clay & Valor: Archaic Greek Vase Painting',
    subtitle: 'Narrative Craftsmanship in Sixth-Century Athens',
    dates: 'April 15, 2027 — August 30, 2027',
    galleryHall: 'Hall I · Archaic & Classical Greece',
    periodFocus: 'Greek Art',
    imageUrl: '/assets/aistudio/greek_art_picture_931afe9e.jpg',
    summary:
      'A focused survey of Attic black-figure amphorae and heroic friezes, highlighting incised line work and mythic iconography.',
    curator: 'Dr. Eleni Papadopoulos, Visiting Hellenic Scholar',
    featuredArtworkId: 'greek-phalanx',
  },
  {
    id: 'exh-past-salon',
    status: 'Past',
    title: 'The Gilded Salon: Portraits of Light & Shadow',
    subtitle: 'Baroque & Nineteenth-Century Academic Masterworks',
    dates: 'January 10, 2026 — August 20, 2026',
    galleryHall: 'Grand Crimson Gallery',
    periodFocus: 'Classical & Baroque',
    imageUrl: '/assets/aistudio/hero_header_image_dc543d35.jpg',
    summary:
      'An acclaimed retrospective pairing monumental salon portraits with intimate sculptural busts inside our crimson exhibition wing.',
    curator: 'Julian Mercer, Chief Archivist',
    featuredArtworkId: 'renaissance-venus',
  },
];

export const UPCOMING_EVENTS: UpcomingEventItem[] = [
  {
    id: 'evt-greek-symposium',
    title: 'Archaic Greek Iconography Symposium',
    date: 'December 18, 2026',
    time: '18:30 — 20:00',
    location: 'Hall I · Hellenic Rotunda',
    speaker: 'Dr. Eleni Papadopoulos',
    imageUrl: '/assets/aistudio/greek_art_picture_931afe9e.jpg',
    shortText:
      'Evening lecture examining incised armor motifs, geometric meander borders, and mythic storytelling on Attic black-figure vessels.',
    description:
      'Join visiting Hellenic scholar Dr. Eleni Papadopoulos for a guided close-reading of our Archaic Greek frieze collection, followed by a private after-hours gallery viewing.',
    seatsAvailable: 24,
  },
  {
    id: 'evt-roman-conservation',
    title: 'Pompeian Fresco Conservation Evening',
    date: 'January 9, 2027',
    time: '17:00 — 19:00',
    location: 'Hall II · Roman Villa Pavilion',
    speaker: 'Prof. Marcus Aurelian',
    imageUrl: '/assets/aistudio/roman_art_picture_2244dbbb.jpg',
    shortText:
      'Live demonstration of traditional lime-plaster mineral pigments and ultraviolet imaging used to preserve Roman wall paintings.',
    description:
      'Discover how conservators stabilize 2,000-year-old buon fresco layers without altering historical brushwork. Includes hands-on mineral pigment samples.',
    seatsAvailable: 16,
  },
];

export const ARTISTS: ArtistProfile[] = [
  {
    id: 'sandro-botticelli',
    name: 'Sandro Botticelli',
    lifespan: '1445 — 1510',
    origin: 'Florence, Republic of Florence',
    period: 'Renaissance Art',
    specialty: 'Tempera Mythology & Poetic Line',
    biography:
      'Born Alessandro di Mariano di Vanni Filipepi, Botticelli trained under Fra Filippo Lippi and became a central painter of the Florentine Golden Age under Medici patronage. His work balances classical proportion with lyrical linear contour.',
    notableWorks: [
      {
        title: 'The Birth of Venus',
        year: 'c. 1485',
        medium: 'Tempera on canvas',
        artworkId: 'renaissance-venus',
      },
      {
        title: 'Primavera',
        year: 'c. 1482',
        medium: 'Tempera on panel',
      },
      {
        title: 'Pallas and the Centaur',
        year: 'c. 1482',
        medium: 'Tempera on canvas',
      },
    ],
    imageUrl: '/assets/aistudio/renaissance_art_6291ce07.jpg',
  },
  {
    id: 'exekias-workshop',
    name: 'Exekias & Attic Workshop',
    lifespan: 'fl. c. 550 — 525 BCE',
    origin: 'Athens, Attica',
    period: 'Greek Art',
    specialty: 'Black-Figure Ceramic Painting',
    biography:
      'Celebrated in antiquity as both potter and painter, Exekias elevated black-figure vase painting to monumental stature through razor-sharp incision, balanced negative space, and psychological stillness.',
    notableWorks: [
      {
        title: 'Hoplites in Phalanx Formation',
        year: 'c. 540 BCE',
        medium: 'Black-figure slip frieze',
        artworkId: 'greek-phalanx',
      },
      {
        title: 'Achilles and Ajax Playing Dice',
        year: 'c. 540 BCE',
        medium: 'Terracotta amphora',
      },
    ],
    imageUrl: '/assets/aistudio/greek_art_picture_931afe9e.jpg',
  },
  {
    id: 'campanian-master',
    name: 'Master of the Campanian Fourth Style',
    lifespan: 'fl. 50 — 79 CE',
    origin: 'Pompeii & Herculaneum, Roman Empire',
    period: 'Roman Art',
    specialty: 'Buon Fresco Architectural Murals',
    biography:
      'Active along the Bay of Naples during the reign of Nero and the Flavian emperors, the Campanian ateliers fused illusionistic colonnades with mythological panel paintings inside patrician villas.',
    notableWorks: [
      {
        title: 'Mythological Court & Apollo Fresco',
        year: 'c. 65 CE',
        medium: 'Buon fresco on mortar',
        artworkId: 'roman-fresco',
      },
      {
        title: 'Villa Triclinium Procession',
        year: 'c. 70 CE',
        medium: 'Mineral pigment plaster',
      },
    ],
    imageUrl: '/assets/aistudio/roman_art_picture_2244dbbb.jpg',
  },
];

export const VISIT_INFO = {
  openingHours: [
    {day: 'Tuesday — Friday', hours: '10:00 — 18:00', note: 'Last admission 17:15'},
    {day: 'Saturday', hours: '10:00 — 20:00', note: 'Evening Gallery Illumination'},
    {day: 'Sunday', hours: '11:00 — 17:00', note: 'Curator Walkthrough at 14:00'},
    {day: 'Monday', hours: 'Closed', note: 'Conservation & Archival Maintenance'},
  ],
  ticketPrices: [
    {tier: 'General Admission', price: '$18', detail: 'Full access to Permanent Collections & Current Exhibitions'},
    {tier: 'Students & Scholars', price: '$10', detail: 'Valid academic or institutional identification'},
    {tier: 'Seniors (65+)', price: '$12', detail: 'Includes audio guide commentary'},
    {tier: 'Youth (Under 16) & Members', price: 'Free', detail: 'Complimentary entry every day'},
  ],
  location: {
    address: '420 Corinthian Promenade, Cultural Quarter',
    city: 'Florence Wing · Heritage District',
    transit: 'Metro Line B (Athenaeum Station, 4 min walk) · Tram 3 & 7',
    accessibility: 'Step-free access across all three gallery halls, wheelchair loans, tactile reliefs, and quiet hours Sunday 11:00–12:30.',
  },
};

export const CONTACT_INFO = {
  generalEmail: 'curatorial@classicalartmuseum.org',
  pressEmail: 'archives@classicalartmuseum.org',
  phone: '+1 (555) 284-1924',
  deskHours: 'Tuesday – Sunday, 09:30 – 17:30',
  address: '420 Corinthian Promenade, Cultural Quarter',
};
