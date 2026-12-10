import {useEffect, useState} from 'react';
import {X, ZoomIn, ZoomOut} from 'lucide-react';
import {ArtworkItem} from '../data/museumData';
import {MuseumImage} from './MuseumImage';

interface ArtworkDialogProps {
  artwork: ArtworkItem | null;
  onClose: () => void;
  onSelectArtist?: (artistId: string) => void;
}

export function ArtworkDialog({
  artwork,
  onClose,
  onSelectArtist,
}: ArtworkDialogProps) {
  const [zoomed, setZoomed] = useState(false);

  useEffect(() => {
    setZoomed(false);
  }, [artwork]);

  useEffect(() => {
    if (!artwork) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [artwork, onClose]);

  if (!artwork) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#1A0F0A]/90 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="artwork-dialog-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl bg-[#2C1A10] border border-[#5C3D2E] border-t-2 border-t-[#CA8A04] rounded-[6px] quest-modal-shadow overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 px-6 py-4 border-b border-[#3D2517]">
          <div className="min-w-0">
            <p className="font-mono text-xs text-[#CA8A04] tracking-wider uppercase truncate">
              {artwork.accessionNumber} · {artwork.period}
            </p>
            <h2
              id="artwork-dialog-title"
              className="font-display text-lg sm:text-xl font-bold text-[#F5E6D3] truncate"
            >
              {artwork.title}
            </h2>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setZoomed((prev) => !prev)}
              className="min-h-[40px] px-3 py-2 flex items-center gap-1.5 text-xs font-display tracking-wider uppercase bg-[#1A0F0A]/70 border border-[#5C3D2E] text-[#F5E6D3] rounded-[4px] hover:border-[#CA8A04] transition-colors cursor-pointer whitespace-nowrap"
            >
              {zoomed ? (
                <>
                  <ZoomOut className="w-4 h-4 text-[#CA8A04]" aria-hidden="true" />
                  Fit Frame
                </>
              ) : (
                <>
                  <ZoomIn className="w-4 h-4 text-[#CA8A04]" aria-hidden="true" />
                  Inspect
                </>
              )}
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close Artwork View"
              className="min-w-[40px] min-h-[40px] flex items-center justify-center rounded-[4px] text-[#BFA98A] hover:text-[#F5E6D3] hover:bg-[#3D2517] transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 max-h-[80vh] overflow-y-auto">
          <div className="lg:col-span-7 bg-[#1A0F0A] p-4 sm:p-6 flex flex-col justify-center border-b lg:border-b-0 lg:border-r border-[#3D2517]">
            <div className="overflow-hidden rounded-[4px] border border-[#5C3D2E]">
              <MuseumImage
                src={artwork.imageUrl}
                alt={artwork.title}
                title={artwork.title}
                className="w-full aspect-[4/3]"
                imgClassName={`w-full h-full object-contain transition-transform duration-300 ${
                  zoomed ? 'scale-125 cursor-zoom-out' : 'scale-100 cursor-zoom-in'
                }`}
              />
            </div>
            <p className="text-xs italic text-[#BFA98A] mt-3">
              Archive Plate: {artwork.imageFilename} · {artwork.galleryWing}
            </p>
          </div>

          <div className="lg:col-span-5 p-6 space-y-5">
            <div>
              <h3 className="font-display text-sm uppercase tracking-wider text-[#CA8A04] mb-2">
                Curatorial Commentary
              </h3>
              <p className="text-sm sm:text-base leading-relaxed text-[#F5E6D3]/95">
                {artwork.curatorialNote}
              </p>
            </div>

            <dl className="divide-y divide-[#3D2517] border-t border-b border-[#3D2517] text-sm">
              <div className="py-2.5 flex justify-between gap-4">
                <dt className="text-[#BFA98A]">Artist / School</dt>
                <dd className="text-right text-[#F5E6D3] font-medium">
                  {onSelectArtist ? (
                    <button
                      type="button"
                      onClick={() => {
                        onClose();
                        onSelectArtist(artwork.artistId);
                      }}
                      className="text-[#CA8A04] hover:underline text-right cursor-pointer"
                    >
                      {artwork.artist}
                    </button>
                  ) : (
                    artwork.artist
                  )}
                </dd>
              </div>
              <div className="py-2.5 flex justify-between gap-4">
                <dt className="text-[#BFA98A]">Date</dt>
                <dd className="text-right text-[#F5E6D3] tabular-nums">{artwork.date}</dd>
              </div>
              <div className="py-2.5 flex justify-between gap-4">
                <dt className="text-[#BFA98A]">Medium</dt>
                <dd className="text-right text-[#F5E6D3]">{artwork.medium}</dd>
              </div>
              <div className="py-2.5 flex justify-between gap-4">
                <dt className="text-[#BFA98A]">Dimensions</dt>
                <dd className="text-right font-mono text-xs text-[#F5E6D3] tabular-nums">
                  {artwork.dimensions}
                </dd>
              </div>
              <div className="py-2.5 space-y-1">
                <dt className="text-[#BFA98A]">Provenance</dt>
                <dd className="text-xs leading-relaxed text-[#F5E6D3]/85">
                  {artwork.provenance}
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </div>
  );
}
