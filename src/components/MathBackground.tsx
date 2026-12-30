import type { CSSProperties } from 'react';

interface MathSymbolItem {
  text: string;
  top: string;
  left: string;
  size: string;
  color: 'blue' | 'orange' | 'cyan';
  opacity: number;
  blur: string;
  rotate: string;
  duration: string;
  delay: string;
}

const HERO_SYMBOLS: MathSymbolItem[] = [
  // Deep large blurred background symbols for depth
  { text: 'π', top: '8%', left: '4%', size: 'text-7xl sm:text-8xl', color: 'cyan', opacity: 0.22, blur: 'blur-[2.5px]', rotate: '-12deg', duration: '18s', delay: '0s' },
  { text: '×', top: '62%', left: '88%', size: 'text-7xl sm:text-8xl', color: 'orange', opacity: 0.2, blur: 'blur-[2.5px]', rotate: '16deg', duration: '19s', delay: '-4s' },
  { text: '√', top: '66%', left: '6%', size: 'text-6xl sm:text-7xl', color: 'blue', opacity: 0.22, blur: 'blur-[2px]', rotate: '-6deg', duration: '17s', delay: '-2s' },
  { text: '%', top: '12%', left: '84%', size: 'text-6xl sm:text-7xl', color: 'orange', opacity: 0.2, blur: 'blur-[2px]', rotate: '14deg', duration: '16s', delay: '-5s' },
  // Mid-ground floating operators & numbers
  { text: '+', top: '26%', left: '42%', size: 'text-4xl sm:text-5xl', color: 'orange', opacity: 0.22, blur: 'blur-[0.6px]', rotate: '12deg', duration: '14s', delay: '-1s' },
  { text: '÷', top: '79%', left: '44%', size: 'text-4xl sm:text-5xl', color: 'cyan', opacity: 0.21, blur: 'blur-[0.8px]', rotate: '-14deg', duration: '16s', delay: '-3s' },
  { text: '=', top: '48%', left: '94%', size: 'text-4xl sm:text-5xl', color: 'blue', opacity: 0.22, blur: 'blur-[0.8px]', rotate: '8deg', duration: '15s', delay: '-2.5s' },
  { text: '∞', top: '86%', left: '72%', size: 'text-5xl', color: 'cyan', opacity: 0.2, blur: 'blur-[1px]', rotate: '6deg', duration: '17s', delay: '-6s' },
  { text: '∑', top: '34%', left: '70%', size: 'text-5xl', color: 'orange', opacity: 0.16, blur: 'blur-[1.5px]', rotate: '-9deg', duration: '18s', delay: '-2s' },
  { text: '3', top: '20%', left: '26%', size: 'text-4xl font-bold', color: 'blue', opacity: 0.15, blur: 'blur-[1.5px]', rotate: '10deg', duration: '20s', delay: '-4.5s' },
  { text: '9', top: '4%', left: '68%', size: 'text-3xl font-bold', color: 'orange', opacity: 0.16, blur: 'blur-[1px]', rotate: '-8deg', duration: '16s', delay: '-3s' },
  // Crisp smaller formulas
  { text: 'a²+b²=c²', top: '7%', left: '48%', size: 'text-base sm:text-lg font-semibold', color: 'cyan', opacity: 0.2, blur: 'blur-[0.3px]', rotate: '-4deg', duration: '19s', delay: '-5s' },
  { text: 'f(x)', top: '42%', left: '2%', size: 'text-xl sm:text-2xl font-semibold', color: 'orange', opacity: 0.2, blur: 'blur-[0.6px]', rotate: '-8deg', duration: '18s', delay: '-3.5s' },
  { text: '7×8=56', top: '89%', left: '21%', size: 'text-base font-medium', color: 'cyan', opacity: 0.19, blur: 'blur-[0.4px]', rotate: '5deg', duration: '17s', delay: '-7s' },
  { text: 'y = mx + b', top: '54%', left: '48%', size: 'text-sm sm:text-base font-medium', color: 'blue', opacity: 0.15, blur: 'blur-[0.8px]', rotate: '-6deg', duration: '21s', delay: '-1.5s' },
];

const SECTION_SYMBOLS: MathSymbolItem[] = [
  { text: '÷', top: '9%', left: '3%', size: 'text-6xl sm:text-7xl', color: 'cyan', opacity: 0.18, blur: 'blur-[2px]', rotate: '-10deg', duration: '17s', delay: '0s' },
  { text: 'π', top: '14%', left: '91%', size: 'text-6xl sm:text-7xl', color: 'orange', opacity: 0.18, blur: 'blur-[2px]', rotate: '12deg', duration: '16s', delay: '-3s' },
  { text: '%', top: '76%', left: '92%', size: 'text-5xl sm:text-6xl', color: 'cyan', opacity: 0.17, blur: 'blur-[1.5px]', rotate: '-12deg', duration: '18s', delay: '-4s' },
  { text: '√', top: '74%', left: '2%', size: 'text-6xl sm:text-7xl', color: 'orange', opacity: 0.17, blur: 'blur-[1.8px]', rotate: '-14deg', duration: '17s', delay: '-2s' },
  { text: '+', top: '44%', left: '95%', size: 'text-4xl', color: 'blue', opacity: 0.19, blur: 'blur-[0.8px]', rotate: '9deg', duration: '15s', delay: '-1s' },
  { text: '×', top: '42%', left: '1.5%', size: 'text-4xl', color: 'cyan', opacity: 0.18, blur: 'blur-[0.8px]', rotate: '-7deg', duration: '16s', delay: '-5s' },
  { text: '=', top: '88%', left: '48%', size: 'text-4xl', color: 'orange', opacity: 0.16, blur: 'blur-[1px]', rotate: '6deg', duration: '19s', delay: '-6s' },
  { text: 'y = mx + b', top: '5%', left: '62%', size: 'text-base sm:text-lg font-semibold', color: 'blue', opacity: 0.17, blur: 'blur-[0.5px]', rotate: '-4deg', duration: '19s', delay: '-5s' },
  { text: '2² + 3² = 13', top: '90%', left: '18%', size: 'text-sm sm:text-base font-medium', color: 'orange', opacity: 0.15, blur: 'blur-[0.5px]', rotate: '4deg', duration: '20s', delay: '-3.5s' },
  { text: '42', top: '10%', left: '34%', size: 'text-2xl font-bold', color: 'cyan', opacity: 0.12, blur: 'blur-[1.5px]', rotate: '-10deg', duration: '21s', delay: '-2.5s' },
  { text: 'a²+b²=c²', top: '88%', left: '72%', size: 'text-sm font-medium', color: 'blue', opacity: 0.15, blur: 'blur-[0.5px]', rotate: '-5deg', duration: '18s', delay: '-4.2s' },
];

const COMPACT_SYMBOLS: MathSymbolItem[] = [
  { text: 'π', top: '10%', left: '2%', size: 'text-5xl', color: 'cyan', opacity: 0.18, blur: 'blur-[1.5px]', rotate: '-10deg', duration: '16s', delay: '0s' },
  { text: '%', top: '14%', left: '94%', size: 'text-5xl', color: 'orange', opacity: 0.18, blur: 'blur-[1.5px]', rotate: '12deg', duration: '15s', delay: '-2s' },
  { text: '×', top: '76%', left: '2%', size: 'text-5xl', color: 'orange', opacity: 0.16, blur: 'blur-[1.2px]', rotate: '15deg', duration: '17s', delay: '-3s' },
  { text: '√', top: '72%', left: '94%', size: 'text-5xl', color: 'cyan', opacity: 0.17, blur: 'blur-[1.2px]', rotate: '-8deg', duration: '18s', delay: '-1.5s' },
  { text: '+', top: '42%', left: '1%', size: 'text-3xl', color: 'blue', opacity: 0.16, blur: 'blur-[0.8px]', rotate: '6deg', duration: '19s', delay: '-4s' },
  { text: '÷', top: '44%', left: '96%', size: 'text-3xl', color: 'orange', opacity: 0.15, blur: 'blur-[0.8px]', rotate: '-6deg', duration: '19s', delay: '-2.5s' },
];

const COLOR_STYLES: Record<MathSymbolItem['color'], CSSProperties> = {
  cyan: {
    color: '#00D2FF',
    textShadow: '0 0 14px rgba(0, 210, 255, 0.75), 0 0 28px rgba(0, 119, 255, 0.45)',
  },
  blue: {
    color: '#2B8CFF',
    textShadow: '0 0 16px rgba(0, 119, 255, 0.8), 0 0 32px rgba(0, 89, 255, 0.45)',
  },
  orange: {
    color: '#FF8C1A',
    textShadow: '0 0 14px rgba(255, 110, 0, 0.75), 0 0 28px rgba(255, 110, 0, 0.4)',
  },
};

interface MathBackgroundProps {
  variant?: 'hero' | 'section' | 'compact';
}

export function MathBackground({ variant = 'section' }: MathBackgroundProps) {
  const symbols =
    variant === 'hero'
      ? HERO_SYMBOLS
      : variant === 'compact'
        ? COMPACT_SYMBOLS
        : SECTION_SYMBOLS;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden select-none"
    >
      {/* Subtle night chalkboard graph-paper grid */}
      <div className="math-grid-pattern absolute inset-0 opacity-85 [mask-image:radial-gradient(ellipse_at_center,black_35%,transparent_94%)]" />
      <div className="math-grid-pattern-fine absolute inset-0 opacity-75 [mask-image:radial-gradient(ellipse_at_center,black_25%,transparent_90%)]" />

      {/* Soft ambient neon glow pools */}
      <div className="absolute -top-24 -left-16 h-[320px] w-[320px] rounded-full bg-[#0077FF]/12 blur-3xl" />
      <div className="absolute -bottom-24 -right-16 h-[300px] w-[300px] rounded-full bg-[#FF6E00]/10 blur-3xl" />

      {/* Soft glowing floating math symbols with depth */}
      {symbols.map((item, idx) => (
        <span
          key={`${variant}-${idx}`}
          className={`math-symbol-float font-display absolute leading-none ${item.size} ${item.blur}`}
          style={
            {
              top: item.top,
              left: item.left,
              opacity: item.opacity,
              '--math-rot': item.rotate,
              '--math-dur': item.duration,
              '--math-delay': item.delay,
              ...COLOR_STYLES[item.color],
            } as CSSProperties
          }
        >
          {item.text}
        </span>
      ))}
    </div>
  );
}
