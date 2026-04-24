'use client';

import React, { useEffect, useRef, useState, useMemo } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { cn } from '@/lib/utils';

const TOTAL_FRAMES = 240;

const RocketScrollytelling = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [images, setImages] = useState<HTMLImageElement[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  // Smooth out the scroll progress
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  // Map progress to frame index
  const frameIndex = useTransform(smoothProgress, [0, 1], [1, TOTAL_FRAMES]);

  // Preload images
  useEffect(() => {
    const preloadImages = async () => {
      const loadedImages: HTMLImageElement[] = [];
      let loadedCount = 0;

      for (let i = 1; i <= TOTAL_FRAMES; i++) {
        const img = new Image();
        const frameNumber = i.toString().padStart(3, '0');
        img.src = `/frames/ezgif-frame-${frameNumber}.jpg`;
        img.onload = () => {
          loadedCount++;
          if (loadedCount === TOTAL_FRAMES) {
            setIsLoaded(true);
          }
        };
        loadedImages.push(img);
      }
      setImages(loadedImages);
    };

    preloadImages();
  }, []);

  // Draw frame to canvas
  useEffect(() => {
    const render = () => {
      const index = Math.floor(frameIndex.get());
      const canvas = canvasRef.current;
      const ctx = canvas?.getContext('2d');

      if (ctx && canvas && images[index - 1]) {
        const img = images[index - 1];
        
        // Calculate dimensions to fit/cover
        const canvasWidth = window.innerWidth;
        const canvasHeight = window.innerHeight;
        canvas.width = canvasWidth;
        canvas.height = canvasHeight;

        const imgRatio = img.width / img.height;
        const canvasRatio = canvasWidth / canvasHeight;

        let drawWidth, drawHeight, offsetX, offsetY;

        if (canvasRatio > imgRatio) {
          drawHeight = canvasHeight;
          drawWidth = canvasHeight * imgRatio;
          offsetX = (canvasWidth - drawWidth) / 2;
          offsetY = 0;
        } else {
          drawWidth = canvasWidth;
          drawHeight = canvasWidth / imgRatio;
          offsetX = 0;
          offsetY = (canvasHeight - drawHeight) / 2;
        }

        ctx.clearRect(0, 0, canvasWidth, canvasHeight);
        ctx.fillStyle = '#050505';
        ctx.fillRect(0, 0, canvasWidth, canvasHeight);
        ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
      }
      requestAnimationFrame(render);
    };

    if (isLoaded) {
      const animationId = requestAnimationFrame(render);
      return () => cancelAnimationFrame(animationId);
    }
  }, [isLoaded, images, frameIndex]);

  return (
    <div ref={containerRef} className="relative h-[800vh] bg-[#050505]">
      {/* Sticky Canvas */}
      <div className="sticky top-0 left-0 w-full h-screen overflow-hidden">
        <canvas
          ref={canvasRef}
          className="w-full h-full object-cover"
        />
        
        {/* Overlays */}
        <div className="absolute inset-0 pointer-events-none">
          {/* Section 1: Hero */}
          <Section progress={scrollYProgress} range={[0, 0.15]}>
            <h1 className="text-7xl md:text-9xl font-bold tracking-tighter mb-4 bg-gradient-to-b from-white to-white/50 bg-clip-text text-transparent">
              STELLARIS X-1
            </h1>
            <p className="text-xl md:text-2xl text-white/60 max-w-2xl mx-auto uppercase tracking-[0.2em] font-medium">
              Beyond the atmosphere. Beyond expectations.
            </p>
          </Section>

          {/* Section 2: Engineering */}
          <Section progress={scrollYProgress} range={[0.2, 0.4]} align="left">
            <h2 className="text-4xl md:text-6xl font-bold tracking-tight mb-6">
              Precision-engineered <br /> for the void.
            </h2>
            <div className="space-y-4 max-w-lg">
              <p className="text-lg text-white/60">
                Advanced carbon-composite structures, cryogenic fuel management, and redundant avionics systems designed for 99.9% reliability.
              </p>
              <div className="h-px w-24 bg-accent-blue" />
            </div>
          </Section>

          {/* Section 3: Propulsion */}
          <Section progress={scrollYProgress} range={[0.45, 0.65]} align="right">
            <h2 className="text-4xl md:text-6xl font-bold tracking-tight mb-6">
              Unrivaled thrust. <br /> Intelligent control.
            </h2>
            <div className="space-y-4 max-w-lg ml-auto text-right">
              <p className="text-lg text-white/60">
                Nine high-efficiency staged-combustion engines delivering 12 million newtons of thrust. Real-time thrust vectoring ensures a perfect ascent.
              </p>
              <div className="h-px w-24 bg-accent-cyan ml-auto" />
            </div>
          </Section>

          {/* Section 4: Avionics */}
          <Section progress={scrollYProgress} range={[0.7, 0.85]} align="left">
            <h2 className="text-4xl md:text-6xl font-bold tracking-tight mb-6 text-accent-cyan">
              Massive capacity. <br /> Seamless connectivity.
            </h2>
            <div className="space-y-4 max-w-lg">
              <p className="text-lg text-white/60">
                Integrated laser-link communication and a cavernous 100-ton payload bay. Designed for moon bases, Mars colonies, and beyond.
              </p>
            </div>
          </Section>

          {/* Section 5: Conclusion */}
          <Section progress={scrollYProgress} range={[0.9, 1]}>
            <h2 className="text-5xl md:text-7xl font-bold tracking-tight mb-8">
              The future is <br /> multi-planetary.
            </h2>
            <button className="px-12 py-4 rounded-full bg-white text-black font-bold text-lg hover:scale-105 transition-transform">
              Explore Stellaris X-1
            </button>
          </Section>
        </div>
      </div>
    </div>
  );
};

const Section = ({ 
  children, 
  progress, 
  range, 
  align = 'center' 
}: { 
  children: React.ReactNode; 
  progress: any; 
  range: [number, number];
  align?: 'left' | 'right' | 'center';
}) => {
  // Ensure the range values are strictly increasing and within [0, 1]
  // to avoid Web Animations API errors (monotonically non-decreasing offsets)
  const inputValues = useMemo(() => {
    const buffer = 0.05;
    // Initial values based on the range and a buffer for fading in/out
    let vals = [
      range[0] - buffer,
      range[0],
      range[1],
      range[1] + buffer
    ];
    
    // First, clamp all values to the valid [0, 1] range for scroll progress
    vals = vals.map(v => Math.min(Math.max(v, 0), 1));
    
    // Ensure values are strictly increasing to satisfy Web Animations API requirements.
    // If values are equal, we increment the subsequent ones by a tiny amount.
    for (let i = 1; i < vals.length; i++) {
      if (vals[i] <= vals[i - 1]) {
        vals[i] = Math.min(1, vals[i - 1] + 0.0001);
      }
    }
    
    // If the above loop pushed the last value beyond 1, we must cascade the adjustments back down.
    if (vals[vals.length - 1] > 1 || (vals[vals.length - 1] === 1 && vals[vals.length - 2] >= 1)) {
      vals[vals.length - 1] = 1;
      for (let i = vals.length - 2; i >= 0; i--) {
        if (vals[i] >= vals[i + 1]) {
          vals[i] = Math.max(0, vals[i + 1] - 0.0001);
        }
      }
    }
    
    return vals;
  }, [range]);


  const opacity = useTransform(progress, inputValues, [0, 1, 1, 0]);
  const y = useTransform(progress, inputValues, [50, 0, 0, -50]);

  return (
    <motion.div
      style={{ opacity, y }}
      className={cn(
        "absolute inset-0 flex flex-col justify-center px-12 md:px-24",
        align === 'center' && "items-center text-center",
        align === 'left' && "items-start text-left",
        align === 'right' && "items-end text-right"
      )}
    >
      <div className="relative group">
        <div className="absolute -inset-8 bg-accent-blue/5 blur-3xl opacity-0 group-hover:opacity-100 transition-opacity" />
        {children}
      </div>
    </motion.div>
  );
};


export default RocketScrollytelling;
