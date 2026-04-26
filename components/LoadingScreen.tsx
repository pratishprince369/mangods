'use client';

import { useEffect, useState } from 'react';

interface Props {
  progress: number;
  onComplete: () => void;
}

export default function LoadingScreen({ progress, onComplete }: Props) {
  const [fading, setFading] = useState(false);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (progress >= 100 && !fading) {
      const t1 = setTimeout(() => {
        setFading(true);
        const t2 = setTimeout(() => {
          setDone(true);
          onComplete();
        }, 800);
        return () => clearTimeout(t2);
      }, 300);
      return () => clearTimeout(t1);
    }
  }, [progress, fading, onComplete]);

  if (done) return null;

  const pct = Math.round(Math.min(progress, 100));

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        backgroundColor: '#0A0500',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '40px',
        zIndex: 10000,
        opacity: fading ? 0 : 1,
        transition: 'opacity 0.8s ease',
        pointerEvents: fading ? 'none' : 'all',
      }}
    >
      {/* Brand name */}
      <div style={{ textAlign: 'center' }}>
        <div
          style={{
            fontFamily: '"Cormorant Garamond", serif',
            fontSize: '11px',
            letterSpacing: '6px',
            color: '#C97B1A',
            textTransform: 'uppercase',
            marginBottom: '12px',
          }}
        >
          Amara Gold
        </div>
        <div
          style={{
            fontFamily: '"Cormorant Garamond", serif',
            fontSize: '52px',
            fontWeight: 300,
            fontStyle: 'italic',
            color: '#FFF8E7',
            lineHeight: 1,
            letterSpacing: '-1px',
          }}
        >
          Pure Gold.
        </div>
      </div>

      {/* Progress bar container */}
      <div style={{ width: '240px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
        {/* Track */}
        <div
          style={{
            width: '100%',
            height: '1px',
            background: 'rgba(255,255,255,0.1)',
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          {/* Fill */}
          <div
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              height: '100%',
              width: `${pct}%`,
              background: 'linear-gradient(90deg, #C97B1A, #F0A830)',
              transition: 'width 0.2s linear',
            }}
          />
        </div>

        {/* Percentage */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <span
            style={{
              fontFamily: 'Inter, sans-serif',
              fontSize: '10px',
              letterSpacing: '3px',
              color: '#C8A87A',
              textTransform: 'uppercase',
            }}
          >
            Loading
          </span>
          <span
            style={{
              fontFamily: 'Inter, sans-serif',
              fontSize: '10px',
              letterSpacing: '2px',
              color: '#C97B1A',
            }}
          >
            {pct}%
          </span>
        </div>
      </div>
    </div>
  );
}
