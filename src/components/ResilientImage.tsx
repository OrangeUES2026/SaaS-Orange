import { useState } from 'react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
  icon?: string;
}

export function ResilientImage({
  src,
  alt,
  className = '',
  fallbackLabel,
  icon = 'view_in_ar',
}: ResilientImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-surface-container border border-outline-variant text-on-surface-variant p-gutter-md text-center gap-gutter-xs ${className}`}
        role="img"
        aria-label={alt}
      >
        <span className="material-symbols-outlined text-primary text-headline-md" aria-hidden="true">
          {icon}
        </span>
        <span className="font-label text-label-sm uppercase tracking-wider truncate max-w-full">
          {fallbackLabel || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
