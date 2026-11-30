import { useId } from 'react';

interface OrnamentalDividerProps {
  variant?: 'simple' | 'diamond' | 'arch';
  className?: string;
}

export function OrnamentalDivider({
  variant = 'diamond',
  className = '',
}: OrnamentalDividerProps) {
  if (variant === 'simple') {
    return (
      <div
        aria-hidden="true"
        className={`flex items-center justify-center gap-3 my-6 ${className}`}
      >
        <span className="h-px flex-1 max-w-[72px] bg-gradient-to-l from-[#C5A059]/60 to-transparent" />
        <span className="h-1.5 w-1.5 rotate-45 border border-[#C5A059]" />
        <span className="h-px flex-1 max-w-[72px] bg-gradient-to-r from-[#C5A059]/60 to-transparent" />
      </div>
    );
  }

  if (variant === 'arch') {
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 220 26"
        fill="none"
        className={`mx-auto w-44 h-6 text-[#C5A059] ${className}`}
      >
        <path
          d="M8 13H84M136 13H212"
          stroke="currentColor"
          strokeOpacity="0.45"
          strokeWidth="0.9"
        />
        <path
          d="M94 13L110 4L126 13L110 22L94 13Z"
          stroke="currentColor"
          strokeWidth="0.9"
        />
        <path
          d="M103 13L110 9L117 13L110 17L103 13Z"
          fill="currentColor"
          fillOpacity="0.22"
          stroke="currentColor"
          strokeWidth="0.8"
        />
        <circle cx="88" cy="13" r="1.4" fill="currentColor" fillOpacity="0.7" />
        <circle cx="132" cy="13" r="1.4" fill="currentColor" fillOpacity="0.7" />
      </svg>
    );
  }

  return (
    <div
      aria-hidden="true"
      className={`flex w-full items-center justify-center ${className}`}
    >
      <svg
        width="210"
        height="26"
        viewBox="0 0 210 26"
        fill="none"
        className="opacity-80"
      >
        <defs>
          <linearGradient
            id="ornamentGradRef"
            x1="0"
            y1="13"
            x2="210"
            y2="13"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#B89B72" stopOpacity="0" />
            <stop offset="30%" stopColor="#B89B72" stopOpacity="0.65" />
            <stop offset="50%" stopColor="#9C7A4C" stopOpacity="0.95" />
            <stop offset="70%" stopColor="#B89B72" stopOpacity="0.65" />
            <stop offset="100%" stopColor="#B89B72" stopOpacity="0" />
          </linearGradient>
        </defs>
        <line
          x1="12"
          y1="13"
          x2="82"
          y2="13"
          stroke="url(#ornamentGradRef)"
          strokeWidth="0.9"
        />
        <line
          x1="128"
          y1="13"
          x2="198"
          y2="13"
          stroke="url(#ornamentGradRef)"
          strokeWidth="0.9"
        />
        <path
          d="M105 4C107.2 7.8 109.5 10.2 114 13C109.5 15.8 107.2 18.2 105 22C102.8 18.2 100.5 15.8 96 13C100.5 10.2 102.8 7.8 105 4Z"
          stroke="#A48458"
          strokeWidth="1"
          fill="#C9AE86"
          fillOpacity="0.35"
        />
        <path
          d="M96 13C92 9.5 87 10 85 13C87 16 92 16.5 96 13Z"
          stroke="#A48458"
          strokeWidth="0.9"
          fill="#C9AE86"
          fillOpacity="0.25"
        />
        <path
          d="M114 13C118 9.5 123 10 125 13C123 16 118 16.5 114 13Z"
          stroke="#A48458"
          strokeWidth="0.9"
          fill="#C9AE86"
          fillOpacity="0.25"
        />
        <circle cx="105" cy="13" r="1.8" fill="#8C6D43" />
      </svg>
    </div>
  );
}

interface HeartAmpersandProps {
  tone?: 'gold' | 'softGold' | 'navy';
  className?: string;
}

const HEART_AMPERSAND_SRC = '/assets/aistudio/image_8872f0c1.png';

/**
 * Renders the user-provided calligraphic ornament emblem with transparent
 * background and smooth anti-aliased champagne-gold or navy tinting.
 */
export function HeartAmpersand({
  tone = 'gold',
  className = 'h-11 w-5',
}: HeartAmpersandProps) {
  const filterId = `couple-emblem-${useId().replace(/:/g, '')}`;

  const rgb =
    tone === 'softGold'
      ? { r: 0.898, g: 0.827, b: 0.702 } // #E5D3B3
      : tone === 'navy'
        ? { r: 0.024, g: 0.157, b: 0.325 } // #062853
        : { r: 0.773, g: 0.627, b: 0.349 }; // #C5A059

  // Preserve original PNG alpha channel while tinting opaque ink cleanly
  const matrix = `0 0 0 0 ${rgb.r}  0 0 0 0 ${rgb.g}  0 0 0 0 ${rgb.b}  0 0 0 1 0`;

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 42 100"
      className={`inline-block shrink-0 ${className}`}
    >
      <defs>
        <filter id={filterId} colorInterpolationFilters="sRGB">
          <feColorMatrix type="matrix" values={matrix} />
        </filter>
      </defs>
      <image
        href={HEART_AMPERSAND_SRC}
        x="0"
        y="0"
        width="42"
        height="100"
        preserveAspectRatio="xMidYMid meet"
        filter={`url(#${filterId})`}
      />
    </svg>
  );
}

interface CoupleConnectorProps {
  variant?: 'cover' | 'hero' | 'card';
  className?: string;
}

export function CoupleConnector({
  variant = 'card',
  className = '',
}: CoupleConnectorProps) {
  if (variant === 'cover') {
    return (
      <span
        aria-hidden="true"
        className={`inline-flex shrink-0 items-center justify-center ${className}`}
      >
        <HeartAmpersand tone="gold" className="h-11 w-5 sm:h-12 sm:w-6" />
      </span>
    );
  }

  if (variant === 'hero') {
    return (
      <div
        aria-hidden="true"
        className={`flex items-center justify-center gap-3 ${className}`}
      >
        <span className="h-px w-14 bg-gradient-to-l from-[#C5A059]/65 to-transparent" />
        <HeartAmpersand tone="gold" className="h-11 w-5" />
        <span className="h-px w-14 bg-gradient-to-r from-[#C5A059]/65 to-transparent" />
      </div>
    );
  }

  // 'card' variant for deep royal navy (#062853) backdrop
  return (
    <div
      aria-hidden="true"
      className={`flex items-center justify-center gap-3 py-0.5 ${className}`}
    >
      <span className="h-px w-10 bg-gradient-to-l from-[#E5D3B3]/50 to-transparent" />
      <HeartAmpersand tone="softGold" className="h-11 w-5" />
      <span className="h-px w-10 bg-gradient-to-r from-[#E5D3B3]/50 to-transparent" />
    </div>
  );
}

