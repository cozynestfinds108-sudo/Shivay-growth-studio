import { useState } from 'react';
import { Image as ImageIcon } from 'lucide-react';

interface SmartImageProps {
  src: string;
  alt: string;
  fallbackTitle: string;
  className?: string;
}

export function SmartImage({ src, alt, fallbackTitle, className = '' }: SmartImageProps) {
  const [failed, setFailed] = useState(false);

  const resolvedSrc = (() => {
    if (!src) return '';
    if (src.startsWith('/') && !src.startsWith('//')) {
      const base = (import.meta.env.BASE_URL || '/').replace(/\/+$/, '');
      return `${base}${src}`;
    }
    return src;
  })();

  if (failed || !resolvedSrc) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-2 bg-zinc-100 dark:bg-zinc-900 text-zinc-500 dark:text-zinc-400 p-6 text-center ${className}`}
      >
        <ImageIcon className="w-7 h-7 opacity-60" aria-hidden="true" />
        <span className="text-xs font-medium max-w-[24ch] leading-snug">{fallbackTitle}</span>
      </div>
    );
  }

  return (
    <img
      src={resolvedSrc}
      alt={alt}
      referrerPolicy="no-referrer"
      loading="lazy"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
