import {useState} from 'react';
import {Sun} from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle: string;
  aspectClass?: string;
}

export function ResilientImage({
  src,
  alt,
  className = '',
  fallbackTitle,
  aspectClass = 'aspect-[16/9]',
}: ResilientImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#DFF2FF] via-[#FFF6E5] to-[#DEF4EA] p-6 text-center ${aspectClass} ${className}`}
        role="img"
        aria-label={alt}
      >
        <Sun className="mb-3 h-10 w-10 text-[#F59E0B]" aria-hidden="true" />
        <p className="font-display text-lg font-bold text-[#173440]">{fallbackTitle}</p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={`block w-full object-cover ${aspectClass} ${className}`}
    />
  );
}
