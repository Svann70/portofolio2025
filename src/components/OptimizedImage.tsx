import { useEffect, useRef, useState } from 'react';
import { OptimizedAsset } from '@/data/works';

interface OptimizedImageProps {
  asset: OptimizedAsset;
  alt: string;
  sizes: string;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
  fallbackLabel?: string;
}

const OptimizedImage = ({
  asset,
  alt,
  sizes,
  className = '',
  imgClassName = '',
  priority = false,
  fallbackLabel,
}: OptimizedImageProps) => {
  const imgRef = useRef<HTMLImageElement>(null);
  const [status, setStatus] = useState<'loading' | 'loaded' | 'error'>('loading');

  useEffect(() => {
    const img = imgRef.current;
    if (img && img.complete && img.naturalWidth > 0) {
      setStatus('loaded');
    } else {
      setStatus('loading');
    }
  }, [asset.fallback]);

  const isSvgOnly = Boolean(asset.svg && !asset.avif && !asset.webp);

  const avifSrcSet = asset.avif
    ? asset.thumbAvif && asset.thumbWidth
      ? `${asset.thumbAvif} ${asset.thumbWidth}w, ${asset.avif} ${asset.width}w`
      : `${asset.avif} ${asset.width}w`
    : undefined;

  const webpSrcSet = asset.webp
    ? asset.thumbWebp && asset.thumbWidth
      ? `${asset.thumbWebp} ${asset.thumbWidth}w, ${asset.webp} ${asset.width}w`
      : `${asset.webp} ${asset.width}w`
    : undefined;

  if (status === 'error') {
    return (
      <div
        className={`flex flex-col items-center justify-center p-4 text-center ${className}`}
        style={{ background: 'var(--paper-warm)', color: 'var(--gray-3)' }}
        role="img"
        aria-label={alt}
      >
        <span className="font-mono text-[0.65rem] uppercase tracking-[0.12em]">
          Image unavailable
        </span>
        <span className="mt-1 text-xs" style={{ color: 'var(--gray-2)' }}>
          {fallbackLabel || alt}
        </span>
      </div>
    );
  }

  return (
    <div
      className={`relative ${className}`}
      style={{ background: 'var(--paper-warm)' }}
    >
      {status === 'loading' && (
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none"
          style={{ background: 'var(--paper-warm)' }}
        />
      )}
      <picture className="block w-full h-full">
        {!isSvgOnly && avifSrcSet && (
          <source type="image/avif" srcSet={avifSrcSet} sizes={sizes} />
        )}
        {!isSvgOnly && webpSrcSet && (
          <source type="image/webp" srcSet={webpSrcSet} sizes={sizes} />
        )}
        <img
          ref={imgRef}
          src={asset.svg || asset.fallback}
          alt={alt}
          width={asset.width}
          height={asset.height}
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
          {...({ fetchpriority: priority ? 'high' : 'auto' } as Record<string, string>)}
          onLoad={() => setStatus('loaded')}
          onError={() => setStatus('error')}
          className={`transition-opacity duration-300 ${status === 'loaded' ? 'opacity-100' : 'opacity-0'} ${imgClassName}`}
        />
      </picture>
    </div>
  );
};

export default OptimizedImage;
