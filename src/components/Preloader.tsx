import { useEffect, useRef } from 'react';
import gsap from 'gsap';

interface PreloaderProps {
  onComplete: () => void;
}

const LETTERS = ['S', 'A', 'R', 'T', 'H', 'I', 'K'];

export function Preloader({ onComplete }: PreloaderProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const wordRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const topHalves = gsap.utils.toArray<HTMLElement>('.slice-top');
      const bottomHalves = gsap.utils.toArray<HTMLElement>('.slice-bottom');
      const seamLine = '.slice-seam';

      const tl = gsap.timeline({
        onComplete: () => {
          onComplete();
        },
      });

      // Initial state: halves offset vertically and slightly sheared horizontally
      gsap.set(topHalves, { yPercent: -115, x: -8, opacity: 0 });
      gsap.set(bottomHalves, { yPercent: 115, x: 8, opacity: 0 });
      gsap.set(seamLine, { scaleX: 0, opacity: 0 });

      // 1. Sliced halves glide into razor-sharp alignment
      tl.to(
        topHalves,
        {
          yPercent: 0,
          x: 0,
          opacity: 1,
          duration: 0.95,
          stagger: 0.055,
          ease: 'power4.out',
        },
        0.15
      )
        .to(
          bottomHalves,
          {
            yPercent: 0,
            x: 0,
            opacity: 1,
            duration: 0.95,
            stagger: 0.055,
            ease: 'power4.out',
          },
          0.15
        )
        // Subtle horizontal slice seam flash as letters lock
        .to(
          seamLine,
          {
            scaleX: 1,
            opacity: 0.45,
            duration: 0.45,
            ease: 'power3.out',
          },
          0.65
        )
        .to(
          seamLine,
          {
            opacity: 0,
            duration: 0.35,
            ease: 'power2.in',
          },
          1.05
        )
        // Gentle editorial tracking & scale settle
        .to(
          wordRef.current,
          {
            letterSpacing: '0.14em',
            scale: 0.985,
            duration: 0.55,
            ease: 'power3.inOut',
          },
          1.1
        )
        // 2. Curtain lifts up to reveal the website
        .to(
          wordRef.current,
          {
            y: -28,
            opacity: 0,
            duration: 0.45,
            ease: 'power3.in',
          },
          1.62
        )
        .to(
          containerRef.current,
          {
            yPercent: -100,
            duration: 0.95,
            ease: 'power4.inOut',
          },
          1.72
        );
    }, containerRef);

    return () => ctx.revert();
  }, [onComplete]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#070709] text-[#f4f1ea] select-none overflow-hidden"
    >
      {/* Subtle film grain on the preloader curtain */}
      <div className="grain-overlay pointer-events-none absolute inset-0 opacity-35 mix-blend-overlay" />

      {/* Subtle warm radial ambient glow behind the wordmark */}
      <div
        className="pointer-events-none absolute h-[420px] w-[420px] rounded-full opacity-25 blur-[110px]"
        style={{
          background:
            'radial-gradient(circle, rgba(229,154,84,0.45) 0%, rgba(91,110,225,0.12) 55%, transparent 75%)',
        }}
      />

      <div
        ref={wordRef}
        className="relative flex items-center justify-center font-serif text-[clamp(3.25rem,10vw,7.75rem)] leading-none tracking-[0.06em]"
      >
        {/* Razor-thin slice seam */}
        <span className="slice-seam pointer-events-none absolute left-[-6%] right-[-6%] top-1/2 h-px -translate-y-1/2 bg-gradient-to-r from-transparent via-[#e59a54] to-transparent" />

        {LETTERS.map((letter, idx) => (
          <span
            key={idx}
            className="relative inline-block overflow-hidden px-[0.03em]"
          >
            {/* Invisible baseline glyph to preserve exact kerning & box height */}
            <span className="invisible block" aria-hidden="true">
              {letter}
            </span>

            {/* Top sliced half */}
            <span
              className="slice-top absolute inset-0 block"
              style={{ clipPath: 'inset(0 0 50% 0)' }}
            >
              {letter}
            </span>

            {/* Bottom sliced half */}
            <span
              className="slice-bottom absolute inset-0 block"
              style={{ clipPath: 'inset(49.5% 0 0 0)' }}
            >
              {letter}
            </span>
          </span>
        ))}
      </div>
    </div>
  );
}
