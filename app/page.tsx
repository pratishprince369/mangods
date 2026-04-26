'use client';

import { useState, useEffect, useCallback } from 'react';
import Navbar from '@/components/Navbar';
import LoadingScreen from '@/components/LoadingScreen';
import ScrollCanvas from '@/components/ScrollCanvas';
import TextOverlay from '@/components/TextOverlay';
import OriginSection from '@/components/OriginSection';
import ProcessQuote from '@/components/ProcessQuote';
import IngredientsSection from '@/components/IngredientsSection';
import FinalCTA from '@/components/FinalCTA';

export default function HomePage() {
  const [frames, setFrames] = useState<HTMLImageElement[]>([]);
  const [loadProgress, setLoadProgress] = useState(0);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    let cancelled = false;

    async function loadFrames() {
      // Get frame count from API
      let frameCount = 0;
      try {
        const res = await fetch('/api/frame-count');
        const data = await res.json();
        frameCount = data.count ?? 0;
      } catch {
        frameCount = 0;
      }

      if (frameCount === 0) {
        setLoadProgress(100);
        return;
      }

      const images: HTMLImageElement[] = new Array(frameCount);
      let loaded = 0;

      // Preload all frames using Image elements — browser handles caching
      const preloadAll = Array.from({ length: frameCount }, (_, i) => {
        return new Promise<void>((resolve) => {
          const img = new Image();
          const padded = String(i + 1).padStart(4, '0');

          img.onload = () => {
            if (cancelled) { resolve(); return; }
            images[i] = img;
            loaded += 1;
            setLoadProgress(Math.round((loaded / frameCount) * 100));
            if (loaded === frameCount) {
              setFrames([...images]);
            }
            resolve();
          };

          img.onerror = () => {
            if (cancelled) { resolve(); return; }
            loaded += 1;
            setLoadProgress(Math.round((loaded / frameCount) * 100));
            if (loaded === frameCount) {
              setFrames(images.filter(Boolean));
            }
            resolve();
          };

          img.src = `/frames/frame_${padded}.webp`;
        });
      });

      await Promise.all(preloadAll);
    }

    loadFrames();
    return () => { cancelled = true; };
  }, []);

  const handleLoadComplete = useCallback(() => {
    setLoaded(true);
  }, []);

  return (
    <>
      <LoadingScreen progress={loadProgress} onComplete={handleLoadComplete} />

      <div
        style={{
          opacity: loaded ? 1 : 0,
          transition: 'opacity 0.7s ease',
          minHeight: '100vh',
          pointerEvents: loaded ? 'auto' : 'none',
        }}
      >
        <Navbar />

        {/* Canvas scroll section — 500vh */}
        <div className="canvas-section">
          <div className="canvas-sticky">
            {/* Warm amber glow BEHIND canvas — mandatory */}
            <div className="canvas-glow" aria-hidden="true" />

            {/* Frame-by-frame animation canvas */}
            {frames.length > 0 && <ScrollCanvas frames={frames} />}

            {/* Scroll-driven text overlays */}
            <TextOverlay />
          </div>
        </div>

        {/* Below-fold sections */}
        <OriginSection />
        <ProcessQuote />
        <IngredientsSection />
        <FinalCTA />
      </div>
    </>
  );
}
