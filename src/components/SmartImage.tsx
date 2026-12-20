import { useState } from 'react';
import { Sprout } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';

interface SmartImageProps {
  src: string;
  alt: string;
  className?: string;
  containerClassName?: string;
  loading?: 'lazy' | 'eager';
  fallbackLabel?: string;
}

export function SmartImage({
  src,
  alt,
  className = 'w-full h-full object-cover',
  containerClassName = '',
  loading = 'lazy',
  fallbackLabel,
}: SmartImageProps) {
  const { t } = useLanguage();
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);

  return (
    <div
      className={`relative overflow-hidden bg-gradient-to-br from-[#143f31] via-[#1c5944] to-[#2f7d57] dark:from-[#0c241b] dark:via-[#143f31] dark:to-[#235c43] ${containerClassName}`}
    >
      {/* Fallback pattern */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.14]"
        viewBox="0 0 400 300"
        preserveAspectRatio="xMidYMid slice"
      >
        <circle cx="330" cy="60" r="120" fill="#a3e635" fillOpacity="0.28" />
        <path
          d="M-20 230 C 80 170, 170 280, 280 200 C 340 160, 390 190, 440 150"
          fill="none"
          stroke="#f4faf6"
          strokeWidth="1.5"
        />
        <path
          d="M-20 255 C 90 195, 190 295, 300 225 C 350 190, 395 215, 440 175"
          fill="none"
          stroke="#a3e635"
          strokeWidth="1.2"
        />
      </svg>

      {!loaded && !failed && (
        <div
          aria-hidden="true"
          className="skeleton-shimmer absolute inset-0 bg-[#143f31]/30 backdrop-blur-sm"
        />
      )}

      {!failed ? (
        <img
          src={src}
          alt={alt}
          loading={loading}
          decoding="async"
          referrerPolicy="no-referrer"
          onLoad={() => setLoaded(true)}
          onError={() => setFailed(true)}
          className={`transition-all duration-700 ease-out ${
            loaded ? 'opacity-100 scale-100 blur-0' : 'opacity-0 scale-105 blur-md'
          } ${className}`}
        />
      ) : (
        <div
          role="img"
          aria-label={alt}
          className="relative z-10 flex h-full w-full flex-col items-center justify-center gap-3 p-6 text-center text-[#eef7f2]"
        >
          <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#a3e635]/20 text-[#bef264]">
            <Sprout className="h-6 w-6" aria-hidden="true" />
          </span>
          <span className="max-w-[22ch] font-display text-sm font-semibold tracking-tight opacity-95">
            {fallbackLabel || t.common.imageFallbackLabel}
          </span>
        </div>
      )}
    </div>
  );
}
