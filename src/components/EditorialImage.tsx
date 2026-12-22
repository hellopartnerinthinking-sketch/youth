import { useState } from 'react';
import { BookOpen } from 'lucide-react';

interface EditorialImageProps {
  src: string;
  alt: string;
  aspectClass?: string;
  className?: string;
  fallbackTitle?: string;
}

export function EditorialImage({
  src,
  alt,
  aspectClass = 'aspect-[4/3]',
  className = '',
  fallbackTitle = 'PARTNER IN THINKING 스튜디오',
}: EditorialImageProps) {
  const [hasError, setHasError] = useState(false);

  return (
    <div
      className={`relative w-full max-w-full overflow-hidden rounded-xl bg-[#E8EEF0] border border-slate-200/80 ${aspectClass} ${className}`}
    >
      {!hasError ? (
        <img
          src={src}
          alt={alt}
          referrerPolicy="no-referrer"
          onError={() => setHasError(true)}
          className="block h-full w-full object-cover"
        />
      ) : (
        <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#EEF3F4] via-[#E4ECEE] to-[#D8E5E7] p-6 text-center">
          <BookOpen className="mb-3 h-7 w-7 text-[#0F5257]/70" strokeWidth={1.5} />
          <p className="text-sm font-medium text-slate-700">{fallbackTitle}</p>
        </div>
      )}
    </div>
  );
}
