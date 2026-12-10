import {useState} from 'react';
import {Landmark} from 'lucide-react';

interface MuseumImageProps {
  src: string;
  alt: string;
  title?: string;
  className?: string;
  imgClassName?: string;
}

export function MuseumImage({
  src,
  alt,
  title,
  className = '',
  imgClassName = 'w-full h-full object-cover',
}: MuseumImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#2C1A10] via-[#3D2517] to-[#1A0F0A] border border-[#5C3D2E] p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <Landmark className="w-8 h-8 text-[#CA8A04] mb-3 opacity-80" aria-hidden="true" />
        <span className="font-display text-sm tracking-wide text-[#F5E6D3]">
          {title || alt}
        </span>
        <span className="text-xs text-[#BFA98A] mt-1">Archival Plate</span>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[#1A0F0A] ${className}`}>
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        onError={() => setHasError(true)}
        className={imgClassName}
      />
    </div>
  );
}
