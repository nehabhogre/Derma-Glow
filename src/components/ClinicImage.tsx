import { useState } from 'react';
import { Leaf } from 'lucide-react';

interface ClinicImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  priority?: boolean;
  sizes?: string;
}

const GOOGLE_AIDA_HOST = 'lh3.googleusercontent.com/aida-public/';

function getFullResUrl(url: string): string {
  if (!url.includes(GOOGLE_AIDA_HOST)) return url;
  const base = url.replace(/=[a-zA-Z0-9_-]+$/, '');
  return `${base}=s0`;
}

export function ClinicImage({
  src,
  alt,
  className = '',
  fallbackTitle,
  priority = false,
}: ClinicImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-surface-container-low via-secondary-fixed/40 to-surface-container text-secondary p-6 text-center ${className}`}
      >
        <div className="w-11 h-11 rounded-full bg-surface-container-lowest/80 flex items-center justify-center text-primary mb-3 shadow-sm">
          <Leaf className="w-5 h-5" strokeWidth={1.5} />
        </div>
        <span className="font-headline text-base text-on-surface/85 max-w-[18ch]">
          {fallbackTitle || 'Derma Glow Sanctuary'}
        </span>
      </div>
    );
  }

  return (
    <img
      src={getFullResUrl(src)}
      alt={alt}
      referrerPolicy="no-referrer"
      loading={priority ? 'eager' : 'lazy'}
      decoding={priority ? 'sync' : 'async'}
      fetchPriority={priority ? 'high' : 'auto'}
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
