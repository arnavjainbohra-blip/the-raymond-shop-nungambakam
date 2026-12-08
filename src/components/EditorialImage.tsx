import { useState } from 'react';
import { Scissors } from 'lucide-react';

interface EditorialImageProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  fallbackTitle?: string;
  loading?: 'eager' | 'lazy';
}

export function EditorialImage({
  src,
  alt,
  className = '',
  imgClassName = '',
  fallbackTitle = 'The Raymond Shop',
  loading = 'lazy',
}: EditorialImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div
        className={`relative flex flex-col items-center justify-center bg-gradient-to-br from-[#FFFFFF] via-[#FAFAFA] to-[#FFF5F5] text-[#141414] border border-[#EAEAEA] p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <Scissors className="w-6 h-6 text-[#C81925] mb-3 stroke-[1.25]" aria-hidden="true" />
        <span className="font-editorial text-lg tracking-wide">{fallbackTitle}</span>
        <span className="text-xs text-[#525252] mt-1">Khader Nawaz Khan Road</span>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[#FAFAFA] ${className}`}>
      <img
        src={src}
        alt={alt}
        loading={loading}
        referrerPolicy="no-referrer"
        onError={() => setHasError(true)}
        className={`w-full h-full object-cover ${imgClassName}`}
      />
    </div>
  );
}
