import { useId } from 'react';
import {
  getGoldenAmbienceParticles,
  type AmbienceVariant,
  type ParticleTone,
} from '../utils/ambience';

interface GoldenAmbienceOverlayProps {
  variant?: AmbienceVariant;
  className?: string;
}

function getPetalStops(tone: ParticleTone): { start: string; end: string } {
  if (tone === 'ivoryGold') {
    return { start: '#FFF7E4', end: '#DFC289' };
  }
  if (tone === 'softGold') {
    return { start: '#F3E3C3', end: '#C5A059' };
  }
  return { start: '#E8CB92', end: '#AE863C' };
}

function GoldenRosePetal({
  tone,
  gradId,
  className,
}: {
  tone: ParticleTone;
  gradId: string;
  className: string;
}) {
  const stops = getPetalStops(tone);
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 28"
      fill="none"
      className={`${className} drop-shadow-[0_0_5px_rgba(229,211,179,0.45)]`}
    >
      <defs>
        <linearGradient id={gradId} x1="4" y1="2" x2="20" y2="26" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={stops.start} stopOpacity="0.95" />
          <stop offset="58%" stopColor={stops.end} stopOpacity="0.78" />
          <stop offset="100%" stopColor={stops.end} stopOpacity="0.45" />
        </linearGradient>
      </defs>
      {/* Sculpted curved rose petal */}
      <path
        d="M12.6 2.2C18.2 4.8 21.8 11.4 19.6 18.2C17.8 23.7 12.2 26.2 7.8 24.4C3.6 22.6 2.4 16.5 4.9 10.6C6.9 5.9 9.7 3.6 12.6 2.2Z"
        fill={`url(#${gradId})`}
      />
      {/* Delicate golden vein sheen */}
      <path
        d="M12.1 5.4C11.4 11.2 10.6 16.4 9.5 21.6"
        stroke="#FFF8E8"
        strokeOpacity="0.42"
        strokeWidth="0.9"
        strokeLinecap="round"
      />
    </svg>
  );
}

function GoldenSparkle({
  tone,
  className,
}: {
  tone: ParticleTone;
  className: string;
}) {
  const color =
    tone === 'ivoryGold'
      ? '#FFF7E2'
      : tone === 'softGold'
        ? '#EED9AE'
        : '#D2AD64';
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 20 20"
      fill="none"
      className={`${className} drop-shadow-[0_0_6px_rgba(243,227,195,0.75)]`}
    >
      <path
        d="M10 1.2L11.7 8.3L18.8 10L11.7 11.7L10 18.8L8.3 11.7L1.2 10L8.3 8.3L10 1.2Z"
        fill={color}
      />
    </svg>
  );
}

export function GoldenAmbienceOverlay({
  variant = 'card',
  className = '',
}: GoldenAmbienceOverlayProps) {
  const idPrefix = useId().replace(/:/g, '');
  const particles = getGoldenAmbienceParticles(variant);
  const moteToneClass =
    variant === 'hero'
      ? 'bg-[#C5A059]/75 shadow-[0_0_8px_2px_rgba(197,160,89,0.45)]'
      : 'bg-[#F8E9C8]/90 shadow-[0_0_10px_2px_rgba(229,211,179,0.65)]';

  return (
    <div
      aria-hidden="true"
      data-testid={`golden-ambience-${variant}`}
      className={`pointer-events-none absolute inset-0 overflow-hidden select-none ${
        variant === 'card' ? 'z-20 rounded-[26px]' : 'z-20'
      } ${className}`}
    >
      {particles.map((particle, index) => (
        <span
          key={particle.id}
          className={`ambience-track absolute inset-0 block ${particle.fallClass}`}
        >
          <span
            className={`absolute top-0 block ${particle.leftClass} ${particle.swayClass}`}
          >
            {particle.kind === 'petal' ? (
              <GoldenRosePetal
                tone={particle.tone}
                gradId={`${idPrefix}-petal-${index}`}
                className={`${particle.sizeClass} ${
                  variant === 'hero' ? 'opacity-70' : 'opacity-75'
                }`}
              />
            ) : particle.kind === 'sparkle' ? (
              <GoldenSparkle
                tone={particle.tone}
                className={`${particle.sizeClass} ${
                  variant === 'hero' ? 'opacity-65' : 'opacity-80'
                }`}
              />
            ) : (
              <span
                className={`block rounded-full ${particle.sizeClass} ${moteToneClass}`}
              />
            )}
          </span>
        </span>
      ))}
    </div>
  );
}
