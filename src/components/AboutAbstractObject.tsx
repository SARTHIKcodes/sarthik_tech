import { useEffect, useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * Kinetic abstract 3D geometric object rendered purely with SVG + CSS 3D
 * (zero images) floating subtly in the background of the About Me section.
 */
export function AboutAbstractObject() {
  const containerRef = useRef<HTMLDivElement>(null);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 55, damping: 20, mass: 0.9 });
  const smoothY = useSpring(mouseY, { stiffness: 55, damping: 20, mass: 0.9 });

  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-16, 16]);
  const rotateX = useTransform(smoothY, [-0.5, 0.5], [14, -14]);

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      mouseX.set(e.clientX / window.innerWidth - 0.5);
      mouseY.set(e.clientY / window.innerHeight - 0.5);
    };
    window.addEventListener('mousemove', onMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMove);
  }, [mouseX, mouseY]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (!containerRef.current) return;
      gsap.to(containerRef.current, {
        y: -70,
        rotate: 18,
        ease: 'none',
        scrollTrigger: {
          trigger: '#about',
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1.2,
        },
      });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute -right-24 top-1/2 z-0 h-[520px] w-[520px] -translate-y-1/2 opacity-55 md:-right-12 md:h-[620px] md:w-[620px]"
    >
      {/* Subtle atmospheric aura behind sculpture */}
      <div
        className="absolute inset-12 rounded-full blur-[90px]"
        style={{
          background:
            'radial-gradient(circle, rgba(229,154,84,0.16) 0%, rgba(168,62,168,0.08) 45%, transparent 72%)',
        }}
      />

      <motion.div
        style={{
          perspective: 1200,
          rotateX,
          rotateY,
          transformStyle: 'preserve-3d',
        }}
        className="relative flex h-full w-full items-center justify-center"
      >
        {/* Outer rotating orbital ring */}
        <motion.svg
          viewBox="0 0 400 400"
          animate={{ rotate: 360 }}
          transition={{ duration: 48, repeat: Infinity, ease: 'linear' }}
          className="absolute inset-0 h-full w-full"
          fill="none"
        >
          <ellipse
            cx="200"
            cy="200"
            rx="178"
            ry="74"
            stroke="var(--border-strong)"
            strokeWidth="1"
            strokeDasharray="6 8"
          />
          <ellipse
            cx="200"
            cy="200"
            rx="178"
            ry="74"
            stroke="var(--border-strong)"
            strokeWidth="1"
            transform="rotate(60 200 200)"
          />
          <ellipse
            cx="200"
            cy="200"
            rx="178"
            ry="74"
            stroke="var(--accent)"
            strokeOpacity="0.45"
            strokeWidth="1.2"
            transform="rotate(120 200 200)"
          />
        </motion.svg>

        {/* Counter-rotating faceted polyhedron wireframe */}
        <motion.svg
          viewBox="0 0 400 400"
          animate={{ rotate: -360 }}
          transition={{ duration: 36, repeat: Infinity, ease: 'linear' }}
          className="absolute inset-[14%] h-[72%] w-[72%]"
          fill="none"
        >
          <polygon
            points="200,28 348,114 348,286 200,372 52,286 52,114"
            stroke="var(--text)"
            strokeOpacity="0.28"
            strokeWidth="1.1"
          />
          <polygon
            points="200,66 314,132 314,268 200,334 86,268 86,132"
            stroke="var(--accent)"
            strokeOpacity="0.35"
            strokeWidth="1"
            transform="rotate(30 200 200)"
          />
          <path
            d="M200 28 L200 372 M52 114 L348 286 M348 114 L52 286"
            stroke="var(--border-strong)"
            strokeWidth="0.8"
            strokeDasharray="3 6"
          />
          {/* Orbital nodes */}
          <circle cx="200" cy="28" r="4" fill="var(--accent)" fillOpacity="0.7" />
          <circle cx="348" cy="286" r="3.5" fill="var(--text)" fillOpacity="0.45" />
          <circle cx="52" cy="286" r="3.5" fill="var(--text)" fillOpacity="0.45" />
        </motion.svg>

        {/* Floating inner core sphere */}
        <motion.div
          animate={{ scale: [1, 1.07, 1] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
          className="halftone-dots relative h-36 w-36 rounded-full border border-[var(--border-strong)] bg-[var(--surface-tint)] backdrop-blur-md"
        >
          <div
            className="absolute inset-4 rounded-full border border-[var(--accent)]/40"
            style={{
              background:
                'radial-gradient(circle at 35% 30%, rgba(229,154,84,0.28) 0%, transparent 72%)',
            }}
          />
        </motion.div>
      </motion.div>
    </div>
  );
}
