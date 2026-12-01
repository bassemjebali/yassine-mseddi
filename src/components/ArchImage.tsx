import { useEffect, useState } from 'react';
import { IMAGE_MANIFEST } from '../data/imageManifest';

interface ArchImageProps {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
  fetchPriority?: 'high' | 'low' | 'auto';
  sizes?: string;
  fallbackTitle?: string;
}

function buildSrcSet(basePath: string, widths: number[], ext: 'avif' | 'webp'): string {
  return widths.map((w) => `${basePath}-${w}.${ext} ${w}w`).join(', ');
}

export function ArchImage({
  src,
  alt,
  className = '',
  priority = false,
  fetchPriority,
  sizes = '100vw',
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

  if (meta && !useOriginalFallback) {
    const fallbackSrc = meta.webp
      ? `${meta.basePath}-${meta.widths[meta.widths.length - 1]}.webp`
      : src;

    return (
      <picture className="contents">
        {meta.avif && (
          <source
            type="image/avif"
            srcSet={buildSrcSet(meta.basePath, meta.widths, 'avif')}
            sizes={sizes}
          />
        )}
        {meta.webp && (
          <source
            type="image/webp"
            srcSet={buildSrcSet(meta.basePath, meta.widths, 'webp')}
            sizes={sizes}
          />
        )}
        <img
          src={fallbackSrc}
          alt={alt}
          width={meta.width}
          height={meta.height}
          referrerPolicy="no-referrer"
          loading={priority ? 'eager' : 'lazy'}
          decoding={priority ? 'sync' : 'async'}
          fetchPriority={resolvedFetchPriority}
          onError={handleImgError}
          className={className}
        />
      </picture>
    );
  }

  return (
    <img
      src={src}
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
