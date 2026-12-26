import React from 'react';

const PATHS = {
  home: 'M4 11l8-7 8 7v9H4zM9.5 20v-6h5v6',
  people: 'M9 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zM2.5 20c.4-3.8 3-6 6.5-6s6.1 2.2 6.5 6M16 4.500a3.3 3.3 0 0 1 0 6.200M18 14.500c2 .8 3.2 2.7 3.5 5.5',
  steps: 'M5 6h14M5 12h14M5 18h9M17.5 18l1.5 1.5 3-3',
  info: 'M12 3l7.5 3v5.500c0 4.5-3 7.7-7.5 9.5-4.5-1.8-7.5-5-7.5-9.500V6zM8.8 12l2.3 2.3 4.2-4.5',
  phone: 'M6 3h3.500l1.5 4.5-2 1.500a12 12 0 0 0 6 6l1.5-2 4.5 1.500V18a3 3 0 0 1-3 3C10.5 21 3 13.5 3 6a3 3 0 0 1 3-3z',
  chat: 'M4 20l1.3-4A8 8 0 1 1 8.5 19zM9 10.500h6M9 13.500h4',
  arrow: 'M5 12h14M13 6l6 6-6 6',
  close: 'M6 6l12 12M18 6L6 18',
  download: 'M12 4v11M7 10.500l5 5 5-5M5 20h14',
  plus: 'M12 5v14M5 12h14',
  minus: 'M5 12h14',
  filter: 'M4 7h16M7 12h10M10 17h4',
  check: 'M5 12.500l4.5 4.500L19 7.5',
  file: 'M6 3h8l5 5v13H6zM14 3v5h5M9 13h7M9 17h5',
  plane: 'M3 13l18-9-6 17-3.5-6.500z',
  cook: 'M7 14.500A4 4 0 1 1 8 6.700a4.3 4.3 0 0 1 8 0 4 4 0 1 1 1 7.800V20H7zM7 17h10',
  broom: 'M14 3l-5 9M6 12h9l2 9H4zM9 21v-4M13 21v-4',
  care: 'M12 20s-7.5-4.6-7.5-10A4.2 4.2 0 0 1 12 7.6 4.2 4.2 0 0 1 19.5 10c0 5.4-7.5 10-7.5 10zM12 10.500v5M9.5 13h5',
  baby: 'M12 4a8 8 0 1 0 0 16 8 8 0 0 0 0-16zM9.3 11v.01M14.7 11v.01M9.5 14.500c1.5 1.4 3.5 1.4 5 0M12 4c0 1.6 1.6 1.8 1.6 3',
  wheel: 'M12 3.500a8.5 8.5 0 1 0 0 17 8.5 8.5 0 0 0 0-17zM12 10a2 2 0 1 0 0 4 2 2 0 0 0 0-4zM3.7 10.500l6.4.8M20.3 10.500l-6.4.8M12 14v6.3',
  nurse: 'M6 4v5a4 4 0 0 0 8 0V4M10 13v3a4 4 0 0 0 8 0v-2M18 10a2 2 0 1 0 0 4 2 2 0 0 0 0-4z',
  book: 'M4 5h7a2 2 0 0 1 1 1 2 2 0 0 1 1-1h7v14h-7l-1 1-1-1H4zM12 6v14',
};

export type IconName = keyof typeof PATHS;

const JOB_ICONS: Record<string, IconName> = {
  'House Maid': 'home', Cook: 'cook', 'Domestic Worker': 'broom', Caregiver: 'care',
  'Baby sitting': 'baby', Driver: 'wheel', Nurse: 'nurse', Teacher: 'book',
};

export const jobIcon = (job: string): IconName => JOB_ICONS[job] ?? 'people';

export function Icon({ name, size = 24, className }: { name: IconName; size?: number; className?: string }) {
  return (
    <svg
      aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" className={className}
    >
      <path d={PATHS[name]} />
    </svg>
  );
}

const PORTRAITS = [
  ['#ffd9b8', '#1b1650', '#4b4690'],
  ['#d3d2e6', '#f28433', '#1b1650'],
  ['#ffe9d6', '#4b4690', '#f28433'],
  ['#c9d8ea', '#1b1650', '#f28433'],
];

/** Drawn stand-in for a candidate who has no photo. */
export function Portrait({ seed }: { seed: number }) {
  const [background, top, scarf] = PORTRAITS[Math.abs(seed) % PORTRAITS.length];
  return (
    <svg aria-hidden="true" viewBox="0 0 200 200" preserveAspectRatio="xMidYMax slice" style={{ background }}>
      <path d="M22 200c4-38 34-54 78-54s74 16 78 54z" fill={top} />
      <path d="M100 46c-32 0-46 24-46 52 0 26 6 44 14 58 18 14 46 14 64 0 8-14 14-32 14-58 0-28-14-52-46-52z" fill={scarf} />
      <ellipse cx="100" cy="100" rx="29" ry="35" fill="#fff" />
    </svg>
  );
}
