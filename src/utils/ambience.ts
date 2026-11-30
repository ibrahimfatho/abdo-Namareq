export type AmbienceVariant = 'card' | 'hero';
export type ParticleKind = 'petal' | 'mote' | 'sparkle';
export type ParticleTone = 'champagne' | 'softGold' | 'ivoryGold';

export interface GoldenParticleSpec {
  id: string;
  kind: ParticleKind;
  tone: ParticleTone;
  leftClass: string;
  sizeClass: string;
  fallClass: string;
  swayClass: string;
}

const CARD_PARTICLES: readonly GoldenParticleSpec[] = [
  // Gentle falling golden rose petals (framed gracefully across the royal navy card)
  {
    id: 'card-petal-1',
    kind: 'petal',
    tone: 'champagne',
    leftClass: 'left-[8%]',
    sizeClass: 'h-4 w-3.5',
    fallClass: 'ambience-fall-slow ambience-phase-1',
    swayClass: 'ambience-petal-sway-a',
  },
  {
    id: 'card-petal-2',
    kind: 'petal',
    tone: 'softGold',
    leftClass: 'left-[22%]',
    sizeClass: 'h-3.5 w-3',
    fallClass: 'ambience-fall-medium ambience-phase-4',
    swayClass: 'ambience-petal-sway-b',
  },
  {
    id: 'card-petal-3',
    kind: 'petal',
    tone: 'ivoryGold',
    leftClass: 'left-[78%]',
    sizeClass: 'h-4 w-3.5',
    fallClass: 'ambience-fall-slow ambience-phase-2',
    swayClass: 'ambience-petal-sway-b',
  },
  {
    id: 'card-petal-4',
    kind: 'petal',
    tone: 'champagne',
    leftClass: 'left-[90%]',
    sizeClass: 'h-3.5 w-3',
    fallClass: 'ambience-fall-calm ambience-phase-5',
    swayClass: 'ambience-petal-sway-a',
  },
  {
    id: 'card-petal-5',
    kind: 'petal',
    tone: 'softGold',
    leftClass: 'left-[48%]',
    sizeClass: 'h-3 w-2.5',
    fallClass: 'ambience-fall-calm ambience-phase-3',
    swayClass: 'ambience-petal-sway-c',
  },
  {
    id: 'card-petal-6',
    kind: 'petal',
    tone: 'ivoryGold',
    leftClass: 'left-[14%]',
    sizeClass: 'h-3.5 w-3',
    fallClass: 'ambience-fall-medium ambience-phase-6',
    swayClass: 'ambience-petal-sway-c',
  },
  {
    id: 'card-petal-7',
    kind: 'petal',
    tone: 'champagne',
    leftClass: 'left-[84%]',
    sizeClass: 'h-3.5 w-3',
    fallClass: 'ambience-fall-slow ambience-phase-7',
    swayClass: 'ambience-petal-sway-a',
  },

  // Slow luminous gold dust motes
  {
    id: 'card-mote-1',
    kind: 'mote',
    tone: 'ivoryGold',
    leftClass: 'left-[12%]',
    sizeClass: 'h-1.5 w-1.5',
    fallClass: 'ambience-fall-calm ambience-phase-2',
    swayClass: 'ambience-mote-twinkle-a',
  },
  {
    id: 'card-mote-2',
    kind: 'mote',
    tone: 'softGold',
    leftClass: 'left-[30%]',
    sizeClass: 'h-1 w-1',
    fallClass: 'ambience-fall-slow ambience-phase-5',
    swayClass: 'ambience-mote-twinkle-b',
  },
  {
    id: 'card-mote-3',
    kind: 'mote',
    tone: 'champagne',
    leftClass: 'left-[42%]',
    sizeClass: 'h-1.5 w-1.5',
    fallClass: 'ambience-fall-calm ambience-phase-1',
    swayClass: 'ambience-mote-twinkle-a',
  },
  {
    id: 'card-mote-4',
    kind: 'mote',
    tone: 'ivoryGold',
    leftClass: 'left-[60%]',
    sizeClass: 'h-1 w-1',
    fallClass: 'ambience-fall-slow ambience-phase-6',
    swayClass: 'ambience-mote-twinkle-b',
  },
  {
    id: 'card-mote-5',
    kind: 'mote',
    tone: 'softGold',
    leftClass: 'left-[72%]',
    sizeClass: 'h-1.5 w-1.5',
    fallClass: 'ambience-fall-medium ambience-phase-3',
    swayClass: 'ambience-mote-twinkle-a',
  },
  {
    id: 'card-mote-6',
    kind: 'mote',
    tone: 'champagne',
    leftClass: 'left-[88%]',
    sizeClass: 'h-1 w-1',
    fallClass: 'ambience-fall-calm ambience-phase-7',
    swayClass: 'ambience-mote-twinkle-b',
  },
  {
    id: 'card-mote-7',
    kind: 'mote',
    tone: 'ivoryGold',
    leftClass: 'left-[26%]',
    sizeClass: 'h-1.5 w-1.5',
    fallClass: 'ambience-fall-slow ambience-phase-8',
    swayClass: 'ambience-mote-twinkle-a',
  },
  {
    id: 'card-mote-8',
    kind: 'mote',
    tone: 'softGold',
    leftClass: 'left-[66%]',
    sizeClass: 'h-1 w-1',
    fallClass: 'ambience-fall-calm ambience-phase-4',
    swayClass: 'ambience-mote-twinkle-b',
  },

  // Delicate 4-point champagne starlight glints
  {
    id: 'card-sparkle-1',
    kind: 'sparkle',
    tone: 'ivoryGold',
    leftClass: 'left-[18%]',
    sizeClass: 'h-3 w-3',
    fallClass: 'ambience-fall-calm ambience-phase-3',
    swayClass: 'ambience-mote-twinkle-a',
  },
  {
    id: 'card-sparkle-2',
    kind: 'sparkle',
    tone: 'softGold',
    leftClass: 'left-[82%]',
    sizeClass: 'h-3 w-3',
    fallClass: 'ambience-fall-slow ambience-phase-6',
    swayClass: 'ambience-mote-twinkle-b',
  },
  {
    id: 'card-sparkle-3',
    kind: 'sparkle',
    tone: 'champagne',
    leftClass: 'left-[54%]',
    sizeClass: 'h-2.5 w-2.5',
    fallClass: 'ambience-fall-calm ambience-phase-8',
    swayClass: 'ambience-mote-twinkle-a',
  },
];

const HERO_PARTICLES: readonly GoldenParticleSpec[] = [
  {
    id: 'hero-petal-1',
    kind: 'petal',
    tone: 'champagne',
    leftClass: 'left-[10%]',
    sizeClass: 'h-4 w-3.5',
    fallClass: 'ambience-fall-slow ambience-phase-1',
    swayClass: 'ambience-petal-sway-a',
  },
  {
    id: 'hero-petal-2',
    kind: 'petal',
    tone: 'softGold',
    leftClass: 'left-[86%]',
    sizeClass: 'h-4 w-3.5',
    fallClass: 'ambience-fall-slow ambience-phase-3',
    swayClass: 'ambience-petal-sway-b',
  },
  {
    id: 'hero-petal-3',
    kind: 'petal',
    tone: 'champagne',
    leftClass: 'left-[26%]',
    sizeClass: 'h-3.5 w-3',
    fallClass: 'ambience-fall-calm ambience-phase-5',
    swayClass: 'ambience-petal-sway-c',
  },
  {
    id: 'hero-petal-4',
    kind: 'petal',
    tone: 'softGold',
    leftClass: 'left-[74%]',
    sizeClass: 'h-3.5 w-3',
    fallClass: 'ambience-fall-medium ambience-phase-7',
    swayClass: 'ambience-petal-sway-a',
  },
  {
    id: 'hero-petal-5',
    kind: 'petal',
    tone: 'champagne',
    leftClass: 'left-[46%]',
    sizeClass: 'h-3 w-2.5',
    fallClass: 'ambience-fall-calm ambience-phase-2',
    swayClass: 'ambience-petal-sway-b',
  },
  {
    id: 'hero-mote-1',
    kind: 'mote',
    tone: 'champagne',
    leftClass: 'left-[16%]',
    sizeClass: 'h-1.5 w-1.5',
    fallClass: 'ambience-fall-calm ambience-phase-4',
    swayClass: 'ambience-mote-twinkle-a',
  },
  {
    id: 'hero-mote-2',
    kind: 'mote',
    tone: 'champagne',
    leftClass: 'left-[38%]',
    sizeClass: 'h-1 w-1',
    fallClass: 'ambience-fall-slow ambience-phase-6',
    swayClass: 'ambience-mote-twinkle-b',
  },
  {
    id: 'hero-mote-3',
    kind: 'mote',
    tone: 'champagne',
    leftClass: 'left-[64%]',
    sizeClass: 'h-1.5 w-1.5',
    fallClass: 'ambience-fall-slow ambience-phase-2',
    swayClass: 'ambience-mote-twinkle-a',
  },
  {
    id: 'hero-mote-4',
    kind: 'mote',
    tone: 'champagne',
    leftClass: 'left-[88%]',
    sizeClass: 'h-1 w-1',
    fallClass: 'ambience-fall-calm ambience-phase-8',
    swayClass: 'ambience-mote-twinkle-b',
  },
  {
    id: 'hero-sparkle-1',
    kind: 'sparkle',
    tone: 'champagne',
    leftClass: 'left-[20%]',
    sizeClass: 'h-3 w-3',
    fallClass: 'ambience-fall-calm ambience-phase-7',
    swayClass: 'ambience-mote-twinkle-a',
  },
  {
    id: 'hero-sparkle-2',
    kind: 'sparkle',
    tone: 'champagne',
    leftClass: 'left-[80%]',
    sizeClass: 'h-3 w-3',
    fallClass: 'ambience-fall-slow ambience-phase-4',
    swayClass: 'ambience-mote-twinkle-b',
  },
];

export function getGoldenAmbienceParticles(
  variant: AmbienceVariant,
): readonly GoldenParticleSpec[] {
  return variant === 'hero' ? HERO_PARTICLES : CARD_PARTICLES;
}
