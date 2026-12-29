import { useEffect, useRef, type ReactNode } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface PageCurtainProps {
  id: string;
  zIndex: number;
  children: ReactNode;
  className?: string;
}

/**
 * Slides each page up smoothly from underneath the previous page
 * with choreographed text/element entrance.
 */
export function PageCurtain({
  id,
  zIndex,
  children,
  className = '',
}: PageCurtainProps) {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (!sectionRef.current) return;

      gsap.fromTo(
        sectionRef.current,
        { y: 52 },
        {
          y: 0,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 96%',
            end: 'top 52%',
            scrub: 0.9,
          },
        }
      );

      const reveals = sectionRef.current.querySelectorAll('.choreo-text');
      if (reveals.length > 0) {
        gsap.from(reveals, {
          y: 26,
          opacity: 0,
          duration: 0.85,
          stagger: 0.08,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 76%',
            once: true,
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id={id}
      ref={sectionRef}
      style={{
        zIndex,
        boxShadow: 'var(--shadow-curtain)',
      }}
      className={`relative overflow-hidden rounded-t-[32px] border-t border-[var(--border)] bg-[var(--bg-elevated)] transition-colors duration-500 will-change-transform ${className}`}
    >
      {children}
    </section>
  );
}
