import { useEffect, useState } from 'react';
import { IMAGE_MANIFEST } from '../data/imageManifest';

interface ArchImageProps {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
  fetchPriority?: 'high' | 'low' | 'auto';
  sizes?: string;
  variant?: 'full' | 'thumb';
  fallbackTitle?: string;
}

export function ArchImage({
  src,
  alt,
  className = '',
  priority = false,
  fetchPriority,
  variant = 'full',
  fallbackTitle,
}: ArchImageProps) {
  const [useOriginalFallback, setUseOriginalFallback] = useState(false);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setUseOriginalFallback(false);
    setHasError(false);
  }, [src]);

  const meta = IMAGE_MANIFEST[src];
  const resolvedFetchPriority = fetchPriority ?? (priority ? 'high' : 'auto');

  if (hasError) {
    return (
      <div
        className={`relative flex flex-col items-center justify-center bg-[#C1C4C8]/30 border border-[#C1C4C8] text-[#7B7F85] p-8 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <svg
          width="48"
          height="48"
          viewBox="0 0 48 48"
          fill="none"
          aria-hidden="true"
          className="mb-4 stroke-[#7B7F85]"
        >
          <rect x="6" y="10" width="36" height="28" strokeWidth="1" />
          <line x1="6" y1="30" x2="42" y2="30" strokeWidth="1" />
          <path d="M16 30V18H26V30" strokeWidth="1" />
          <circle cx="33" cy="18" r="2.5" strokeWidth="1" />
        </svg>
        <span className="font-serif text-lg text-[#2B2E33]">
          {fallbackTitle || 'Photographie architecturale'}
        </span>
      </div>
    );
  }

  const handleImgError = () => {
    if (meta && !useOriginalFallback) {
      setUseOriginalFallback(true);
    } else {
      setHasError(true);
    }
  };

  let resolvedSrc = src;
  if (meta && !useOriginalFallback && meta.webp) {
    const targetWidth =
      variant === 'thumb' && meta.thumbWidth ? meta.thumbWidth : meta.width;
    resolvedSrc = `${meta.basePath}-${targetWidth}.webp`;
  }

  return (
    <img
      src={resolvedSrc}
      alt={alt}
      width={meta?.width}
      height={meta?.height}
      referrerPolicy="no-referrer"
      loading={priority ? 'eager' : 'lazy'}
      decoding={priority ? 'sync' : 'async'}
      fetchPriority={resolvedFetchPriority}
      onError={handleImgError}
      className={className}
    />
  );
}
