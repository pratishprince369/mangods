'use client';

import { useScrollProgress } from '@/hooks/useScrollProgress';

interface SectionConfig {
  startPct: number;
  endPct: number;
  position: 'bottom-left' | 'top-right' | 'center';
  label: string;
  headline: string;
  headlinePx: number;
  headlineWeight: number;
  headlineItalic?: boolean;
  headlineGradient?: 'cream-to-amber' | 'amber-to-cream';
  headlineColor?: string;
  subtext: string;
  showCTA?: boolean;
}

const SECTIONS: SectionConfig[] = [
  {
    startPct: 0,
    endPct: 22,
    position: 'bottom-left',
    label: 'Cold Pressed Mango',
    headline: 'Pure Gold.\nPerfectly\nBottled.',
    headlinePx: 84,
    headlineWeight: 300,
    headlineItalic: true,
    headlineGradient: 'cream-to-amber',
    subtext: 'Cold-pressed. Never heated. Never artificial.',
  },
  {
    startPct: 30,
    endPct: 55,
    position: 'top-right',
    label: 'The Burst Moment',
    headline: 'Liquid\nSunshine.',
    headlinePx: 76,
    headlineWeight: 400,
    headlineColor: 'var(--cream)',
    subtext: '100% mango. Nothing else in the bottle.',
  },
  {
    startPct: 60,
    endPct: 78,
    position: 'center',
    label: 'Back to Perfection',
    headline: "Nature's\nGold.",
    headlinePx: 92,
    headlineWeight: 300,
    headlineItalic: true,
    headlineGradient: 'amber-to-cream',
    subtext: 'Every drop earning its place in the bottle.',
  },
  {
    startPct: 84,
    endPct: 100,
    position: 'center',
    label: '',
    headline: 'Taste the Gold.',
    headlinePx: 96,
    headlineWeight: 300,
    headlineColor: 'var(--cream)',
    subtext: 'Small batch. Cold pressed. Ships worldwide.',
    showCTA: true,
  },
];

function calcOpacity(
  progressPct: number,
  startPct: number,
  endPct: number
): number {
  const fadeIn = 2;
  const fadeOut = 2;

  if (progressPct < startPct - fadeIn || progressPct > endPct + fadeOut)
    return 0;
  if (progressPct < startPct)
    return (progressPct - (startPct - fadeIn)) / fadeIn;
  if (progressPct > endPct) return 1 - (progressPct - endPct) / fadeOut;
  return 1;
}

function getPositionStyle(
  position: SectionConfig['position']
): React.CSSProperties {
  switch (position) {
    case 'bottom-left':
      return {
        position: 'absolute',
        bottom: '15%',
        left: '10%',
        textAlign: 'left',
      };
    case 'top-right':
      return {
        position: 'absolute',
        top: '18%',
        right: '8%',
        textAlign: 'right',
      };
    case 'center':
      return {
        position: 'absolute',
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        textAlign: 'center',
        width: '600px',
        maxWidth: '90vw',
      };
  }
}

function getHeadlineStyle(section: SectionConfig): React.CSSProperties {
  const base: React.CSSProperties = {
    fontFamily: 'var(--font-cormorant, "Cormorant Garamond", serif)',
    fontSize: `clamp(40px, ${section.headlinePx / 14}vw, ${section.headlinePx}px)`,
    fontWeight: section.headlineWeight,
    fontStyle: section.headlineItalic ? 'italic' : 'normal',
    lineHeight: 1.0,
    whiteSpace: 'pre-line',
    display: 'block',
  };

  if (section.headlineGradient === 'cream-to-amber') {
    return {
      ...base,
      background: 'linear-gradient(135deg, var(--cream) 0%, var(--amber) 100%)',
      WebkitBackgroundClip: 'text',
      WebkitTextFillColor: 'transparent',
      backgroundClip: 'text',
    };
  }
  if (section.headlineGradient === 'amber-to-cream') {
    return {
      ...base,
      background:
        'linear-gradient(135deg, var(--amber) 0%, var(--amber-light) 50%, var(--cream) 100%)',
      WebkitBackgroundClip: 'text',
      WebkitTextFillColor: 'transparent',
      backgroundClip: 'text',
    };
  }
  return { ...base, color: section.headlineColor ?? 'var(--cream)' };
}

export default function TextOverlay() {
  const { progress } = useScrollProgress();
  const progressPct = progress * 100;

  return (
    <>
      {SECTIONS.map((section, i) => {
        const opacity = calcOpacity(progressPct, section.startPct, section.endPct);
        if (opacity === 0) return null;

        return (
          <div
            key={i}
            style={{
              ...getPositionStyle(section.position),
              opacity,
              transition: 'opacity 0.4s ease',
              zIndex: 2,
              pointerEvents: section.showCTA ? 'auto' : 'none',
            }}
          >
            {section.label && (
              <span
                style={{
                  display: 'block',
                  fontFamily: 'var(--font-inter, Inter, sans-serif)',
                  fontSize: '11px',
                  letterSpacing: '4px',
                  color: 'var(--amber)',
                  textTransform: 'uppercase',
                  marginBottom: '16px',
                }}
              >
                {section.label}
              </span>
            )}

            <span style={getHeadlineStyle(section)}>{section.headline}</span>

            <p
              style={{
                fontFamily: 'var(--font-inter, Inter, sans-serif)',
                fontSize: '16px',
                fontWeight: 300,
                color: 'var(--cream-muted)',
                marginTop: '24px',
                lineHeight: 1.85,
              }}
            >
              {section.subtext}
            </p>

            {section.showCTA && (
              <button
                data-cursor-expand
                className="btn-amber"
                style={{ marginTop: '40px' }}
              >
                Shop the Bottle →
              </button>
            )}
          </div>
        );
      })}
    </>
  );
}
