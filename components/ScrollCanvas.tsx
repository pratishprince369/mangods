'use client';

import { useEffect, useRef } from 'react';
import { useScrollProgress } from '@/hooks/useScrollProgress';

interface Props {
  frames: HTMLImageElement[];
}

export default function ScrollCanvas({ frames }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { progress } = useScrollProgress();
  const progressRef = useRef(progress);
  const rafRef = useRef<number>(0);

  useEffect(() => {
    progressRef.current = progress;
  }, [progress]);

  useEffect(() => {
    if (frames.length === 0) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const isMobile = window.innerWidth < 768;

    // Use the canvas's actual CSS dimensions — reliable across all browsers
    const resizeCanvas = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    let lastFrameIndex = -1;

    const draw = () => {
      const totalFrames = frames.length;
      let frameIndex = Math.round(progressRef.current * (totalFrames - 1));

      if (isMobile && frameIndex % 2 !== 0) {
        frameIndex = Math.max(0, frameIndex - 1);
      }

      if (frameIndex !== lastFrameIndex) {
        lastFrameIndex = frameIndex;
        const img = frames[frameIndex];
        if (!img || !img.complete || img.naturalWidth === 0) {
          rafRef.current = requestAnimationFrame(draw);
          return;
        }

        const cw = canvas.width;
        const ch = canvas.height;
        const bw = img.naturalWidth;
        const bh = img.naturalHeight;

        // object-fit: cover — fills the full canvas, no black bars, slight crop on edges
        const scale = Math.max(cw / bw, ch / bh);
        const dw = bw * scale;
        const dh = bh * scale;
        const dx = (cw - dw) / 2;
        const dy = (ch - dh) / 2;

        ctx.clearRect(0, 0, cw, ch);
        ctx.drawImage(img, dx, dy, dw, dh);
      }

      rafRef.current = requestAnimationFrame(draw);
    };

    rafRef.current = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(rafRef.current);
      window.removeEventListener('resize', resizeCanvas);
    };
  }, [frames]);

  return (
    <canvas
      id="scroll-canvas"
      ref={canvasRef}
      aria-label="Mango bottle scroll animation"
    />
  );
}
