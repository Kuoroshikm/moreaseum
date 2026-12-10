import {useEffect, useState} from 'react';
import {X, Landmark} from 'lucide-react';
import {ABOUT_CHAPTERS, ABOUT_MUSEUM_QUOTE} from '../data/museumData';

interface AboutDialogProps {
  isOpen: boolean;
  onClose: () => void;
  initialTab?: string;
  onNavigate?: (section: 'collections' | 'exhibitions' | 'visit') => void;
}

export function AboutDialog({
  isOpen,
  onClose,
  initialTab = 'story',
  onNavigate,
}: AboutDialogProps) {
  const [activeTab, setActiveTab] = useState(initialTab);

  useEffect(() => {
    setActiveTab(initialTab);
  }, [initialTab]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const currentChapter =
    ABOUT_CHAPTERS.find((chapter) => chapter.id === activeTab) || ABOUT_CHAPTERS[0];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#1A0F0A]/85 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="about-dialog-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl bg-[#2C1A10] border border-[#5C3D2E] border-t-2 border-t-[#CA8A04] rounded-[6px] quest-modal-shadow overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 px-6 pt-6 pb-4 border-b border-[#3D2517]">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-[4px] bg-[#3D2517] border border-[#CA8A04]/40 flex items-center justify-center shrink-0">
              <Landmark className="w-4 h-4 text-[#CA8A04]" aria-hidden="true" />
            </div>
            <div>
              <p className="font-mono text-xs tracking-wider text-[#BFA98A] uppercase">
                Institutional Charter
              </p>
              <h2
                id="about-dialog-title"
                className="font-display text-xl sm:text-2xl font-bold text-[#F5E6D3]"
              >
                About Classical Art Museum
              </h2>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close About Dialog"
            className="min-w-[40px] min-h-[40px] flex items-center justify-center rounded-[4px] text-[#BFA98A] hover:text-[#F5E6D3] hover:bg-[#3D2517] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="px-6 py-6 space-y-6 max-h-[75vh] overflow-y-auto">
          <blockquote className="p-5 bg-[#1A0F0A]/75 border border-[#5C3D2E] rounded-[4px] space-y-3">
            <p className="text-base sm:text-lg leading-relaxed text-[#F5E6D3]">
              {ABOUT_MUSEUM_QUOTE.split('\n')[0]}
            </p>
            <p className="font-display text-sm sm:text-base font-semibold text-[#CA8A04] tracking-wide">
              {ABOUT_MUSEUM_QUOTE.split('\n')[1]}
            </p>
          </blockquote>

          <div
            className="flex flex-wrap items-center gap-2 border-b border-[#3D2517] pb-3"
            role="tablist"
            aria-label="About the museum sections"
          >
            {ABOUT_CHAPTERS.map((chapter) => {
              const isSelected = chapter.id === currentChapter.id;
              return (
                <button
                  key={chapter.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveTab(chapter.id)}
                  className={`px-4 py-2 text-xs font-display tracking-wider uppercase rounded-[2px] transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isSelected
                      ? 'bg-[#CA8A04] text-[#1A0F0A] font-semibold'
                      : 'bg-[#1A0F0A]/60 text-[#BFA98A] border border-[#5C3D2E] hover:text-[#F5E6D3] hover:border-[#CA8A04]/50'
                  }`}
                >
                  {chapter.label}
                </button>
              );
            })}
          </div>

          <div role="tabpanel" className="space-y-3">
            <h3 className="font-display text-lg font-semibold text-[#F5E6D3]">
              {currentChapter.title}
            </h3>
            <p className="text-base leading-relaxed text-[#F5E6D3]/90">
              {currentChapter.content}
            </p>
            <p className="text-sm leading-relaxed text-[#BFA98A]">
              {currentChapter.detail}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 px-6 py-4 bg-[#1A0F0A]/80 border-t border-[#3D2517]">
          <div className="flex flex-wrap items-center gap-3">
            {onNavigate && (
              <>
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onNavigate('collections');
                  }}
                  className="px-4 py-2 text-xs font-display tracking-wider uppercase bg-transparent border border-[#CA8A04] text-[#CA8A04] rounded-[4px] hover:bg-[#CA8A04]/15 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  View Collections
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onNavigate('visit');
                  }}
                  className="px-4 py-2 text-xs font-display tracking-wider uppercase text-[#BFA98A] hover:text-[#F5E6D3] hover:bg-[#3D2517] rounded-[4px] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Visit Us
                </button>
              </>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2 text-sm font-display font-semibold bg-[#CA8A04] text-[#1A0F0A] border border-[#DAA520] rounded-[4px] hover:bg-[#B8780A] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
