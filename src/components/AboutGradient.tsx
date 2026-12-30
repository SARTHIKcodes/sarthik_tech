import { useEffect, useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function AboutGradient() {
  const containerRef = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 58, damping: 20, mass: 0.7 });
  const smoothY = useSpring(mouseY, { stiffness: 58, damping: 20, mass: 0.7 });
  const driftX = useTransform(smoothX, [-0.5, 0.5], [-22, 22]);
  const driftY = useTransform(smoothY, [-0.5, 0.5], [-16, 16]);
  const tilt = useTransform(smoothX, [-0.5, 0.5], [-2.5, 2.5]);

  useEffect(() => {
    const onMove = (event: MouseEvent) => {
      mouseX.set(event.clientX / window.innerWidth - 0.5);
      mouseY.set(event.clientY / window.innerHeight - 0.5);
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMove);
  }, [mouseX, mouseY]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (!containerRef.current) return;

      gsap.to(containerRef.current, {
        y: -90,
        x: 18,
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
      className="pointer-events-none absolute -right-44 top-1/2 z-0 h-[520px] w-[520px] -translate-y-1/2 opacity-60 md:-right-4 md:h-[640px] md:w-[640px]"
    >
      <motion.div
        animate={{
          scale: [1, 1.035, 1],
          borderRadius: [
            '58% 42% 48% 52% / 44% 58% 42% 56%',
            '48% 52% 58% 42% / 52% 44% 56% 48%',
            '58% 42% 48% 52% / 44% 58% 42% 56%',
          ],
        }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        style={{
          x: driftX,
          y: driftY,
          rotate: tilt,
          background:
            'radial-gradient(circle at 70% 24%, rgba(255, 214, 164, 0.98) 0%, rgba(229, 154, 84, 0.72) 19%, transparent 38%), radial-gradient(circle at 25% 70%, rgba(184, 93, 46, 0.78) 0%, rgba(184, 93, 46, 0.18) 34%, transparent 55%), linear-gradient(135deg, rgba(24, 18, 16, 0.96) 8%, rgba(99, 53, 29, 0.84) 48%, rgba(229, 154, 84, 0.72) 100%)',
          filter: 'saturate(0.82)',
          boxShadow:
            'inset 0 1px 0 rgba(255, 255, 255, 0.14), inset 0 -40px 100px rgba(20, 12, 8, 0.36), 0 30px 100px rgba(229, 154, 84, 0.09)',
          maskImage:
            'radial-gradient(ellipse 78% 92% at 68% 50%, black 46%, rgba(0,0,0,0.78) 64%, transparent 100%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 78% 92% at 68% 50%, black 46%, rgba(0,0,0,0.78) 64%, transparent 100%)',
        }}
        className="absolute inset-[7%] overflow-hidden rounded-[58%_42%_48%_52%/44%_58%_42%_56%]"
      >
        <div className="grain-overlay absolute inset-0 opacity-[0.14] mix-blend-soft-light" />
        <motion.div
          animate={{ x: [0, 18, 0], y: [0, -12, 0], scale: [1, 1.12, 1] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -bottom-[8%] -left-[6%] h-[62%] w-[62%] rounded-full blur-3xl"
          style={{
            background:
              'radial-gradient(circle, rgba(119, 69, 38, 0.58), rgba(119, 69, 38, 0) 68%)',
          }}
        />
        <motion.div
          animate={{ x: [0, -20, 0], y: [0, 16, 0], scale: [1, 1.08, 1] }}
          transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut', delay: 0.4 }}
          className="absolute right-[1%] top-[7%] h-[52%] w-[52%] rounded-full blur-3xl"
          style={{
            background:
              'radial-gradient(circle, rgba(255, 196, 132, 0.58), rgba(255, 196, 132, 0) 70%)',
          }}
        />
        <motion.div
          animate={{ x: [0, -14, 0], y: [0, -18, 0], scale: [1, 1.15, 1] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut', delay: 0.7 }}
          className="absolute -right-[12%] bottom-[14%] h-[44%] w-[44%] rounded-full blur-2xl"
          style={{
            background:
              'radial-gradient(circle, rgba(245, 150, 72, 0.42), rgba(245, 150, 72, 0) 68%)',
          }}
        />
      </motion.div>
    </div>
  );
}
