'use client';
import { useEffect, useRef, useState, type ImgHTMLAttributes } from 'react';
import { cn } from '@/lib/format';

type Props = { src: string; srcSet?: string; lqip?: string; alt: string; width: number; height: number; sizes?: string; priority?: boolean; ratio?: string; className?: string; imgClassName?: string } & Omit<ImgHTMLAttributes<HTMLImageElement>, 'src' | 'srcSet' | 'width' | 'height'>;

// Imagem com placeholder borrado (LQIP) e fade-in ao carregar. Reserva espaço pelo aspect-ratio (sem CLS).
export function Img({ src, srcSet, lqip, alt, width, height, sizes = '100vw', priority, ratio, className, imgClassName, style, ...rest }: Props) {
  const ref = useRef<HTMLImageElement>(null);
  const [loaded, setLoaded] = useState(!!priority);
  useEffect(() => {
    if (ref.current?.complete && ref.current.naturalWidth) setLoaded(true);
  }, []);
  return (
    <span
      className={cn('relative block overflow-hidden bg-surface', className)}
      style={{ aspectRatio: ratio ?? `${width} / ${height}`, backgroundImage: lqip ? `url(${lqip})` : undefined, backgroundSize: 'cover', backgroundPosition: 'center', ...style }}
    >
      <img
        ref={ref}
        src={src}
        srcSet={srcSet}
        sizes={sizes}
        alt={alt}
        width={width}
        height={height}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        fetchPriority={priority ? 'high' : undefined}
        onLoad={() => setLoaded(true)}
        className={cn('absolute inset-0 h-full w-full object-cover transition-opacity duration-[600ms] ease-out', loaded ? 'opacity-100' : 'opacity-0', imgClassName)}
        {...rest}
      />
    </span>
  );
}
