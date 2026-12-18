// The site's few line icons, drawn on a 24px grid like the mockup's.
type Props = { className?: string; size?: number };

function Svg({ className, size, children }: Props & { children: React.ReactNode }) {
  return (
    <svg className={className} viewBox="0 0 24 24" width={size} height={size} aria-hidden="true">
      {children}
    </svg>
  );
}

const line = { fill: 'none', stroke: 'currentColor', strokeWidth: 2 } as const;

export const ArrowUpRight = (p: Props) => <Svg {...p}><path d="M7 17L17 7M8 7h9v9" {...line} /></Svg>;
export const ArrowLeft = (p: Props) => <Svg {...p}><path d="M20 12H5M11 5l-7 7 7 7" {...line} /></Svg>;
export const ArrowRight = (p: Props) => <Svg {...p}><path d="M4 12h15M13 5l7 7-7 7" {...line} /></Svg>;
export const ArrowDown = (p: Props) => <Svg {...p}><path d="M12 4v15M5 13l7 7 7-7" {...line} /></Svg>;
export const Close = (p: Props) => <Svg {...p}><path d="M5 5l14 14M19 5L5 19" {...line} /></Svg>;
export const MenuLines = (p: Props) => <Svg {...p}><path d="M3 8h18M3 16h18" {...line} /></Svg>;

export const Sun = (p: Props) => (
  <Svg {...p}>
    <circle cx="12" cy="12" r="4.2" fill="currentColor" />
    <path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M19.1 4.9L17 7M7 17l-2.1 2.1" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
  </Svg>
);
export const Moon = (p: Props) => <Svg {...p}><path d="M20 14.5A8.5 8.5 0 019.5 4a8.5 8.5 0 1010.5 10.5z" fill="currentColor" /></Svg>;
