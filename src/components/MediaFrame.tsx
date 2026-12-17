import { useState } from 'react';
import { Monitor } from 'lucide-react';

interface MediaFrameProps {
  src: string;
  alt: string;
  title?: string;
  className?: string;
}

export function MediaFrame({
  src,
  alt,
  title,
  className = 'w-full h-full object-cover',
}: MediaFrameProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className="w-full h-full flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-dark-surface-container-high via-dark-surface-container to-dark-surface-container-lowest p-4 text-center"
      >
        <span className="inline-flex items-center justify-center w-10 h-10 rounded bg-dark-primary-container/30 text-dark-primary">
          <Monitor className="w-5 h-5" aria-hidden="true" />
        </span>
        <span className="font-label text-label-sm text-dark-on-surface">
          {title || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
