import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface BackgroundRevealFooterProps {
  onNavigate: (target: string) => void;
}

export function BackgroundRevealFooter({
  onNavigate,
}: BackgroundRevealFooterProps) {
  const footerRef = useRef<HTMLElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const wordmarkRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (!footerRef.current || !glowRef.current || !wordmarkRef.current) return;

      // Smooth magenta/pink bottom glow rising up as you scroll in (slowrat style)
      gsap.fromTo(
        glowRef.current,
        { opacity: 0.25, y: 80 },
        {
          opacity: 1,
          y: 0,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: footerRef.current,
            start: 'top 95%',
            end: 'bottom bottom',
            scrub: 1,
          },
        }
      );

      // Giant SARTHIK wordmark rises up boldly from the bottom
      gsap.fromTo(
        wordmarkRef.current,
        { y: 90, opacity: 0.2 },
        {
          y: 0,
          opacity: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: footerRef.current,
            start: 'top 85%',
            end: 'bottom bottom',
            scrub: 1,
          },
        }
      );
    }, footerRef);

    return () => ctx.revert();
  }, []);

  return (
    <footer
      id="contact"
      ref={footerRef}
      style={{
        zIndex: 50,
        backgroundColor: 'var(--footer-bg)',
        color: 'var(--footer-text)',
        boxShadow: 'var(--shadow-curtain)',
      }}
      className="relative overflow-hidden rounded-t-[32px] border-t border-[var(--border)] px-6 pb-8 pt-20 transition-colors duration-500 md:px-10 md:pt-24 lg:px-14"
    >
      {/* Signature rising pink/magenta bottom gradient glow */}
      <div
        ref={glowRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[82%] will-change-transform"
        style={{
          background:
            'linear-gradient(to top, var(--footer-glow) 0%, var(--footer-glow-mid) 40%, transparent 100%)',
        }}
      />

      <div className="relative z-10 mx-auto flex max-w-[1600px] flex-col justify-between">
        {/* Top Row: 2 columns (exact slowrat composition) */}
        <div className="grid gap-10 md:grid-cols-12 md:items-start">
          <div className="md:col-span-6">
            <p
              style={{ color: 'var(--footer-muted)' }}
              className="font-sans text-sm tracking-wide"
            >
              Your move
            </p>
            <h2 className="mt-2 font-editorial text-[clamp(2.5rem,5vw,4.35rem)] font-bold leading-[1.02] tracking-[-0.025em]">
              Let&apos;s talk about
              <br />
              your project
            </h2>
          </div>

          <div className="md:col-span-6 md:pl-8 lg:pl-16">
            <p
              style={{ color: 'var(--footer-muted)' }}
              className="max-w-md font-sans text-sm leading-relaxed md:text-[15px]"
            >
              If you&apos;ve got a messy idea you want turned into a clean,
              shipped project, I&apos;d love to hear about it. Tell me what
              you&apos;re working on.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href="mailto:sarthik.maity.22.11@gmail.com"
                style={{
                  backgroundColor: 'var(--footer-btn-bg)',
                  color: 'var(--footer-btn-text)',
                }}
                className="inline-flex items-center justify-center rounded-sm px-5 py-2.5 text-xs font-medium tracking-wide transition-transform duration-200 hover:scale-[1.03] active:scale-[0.98]"
              >
                Start a conversation
              </a>
              <a
                href="https://github.com/SARTHIKcodes"
                target="_blank"
                rel="noreferrer"
                style={{
                  borderColor: 'var(--footer-border)',
                  color: 'var(--footer-text)',
                }}
                className="inline-flex items-center justify-center rounded-sm border px-5 py-2.5 text-xs font-medium tracking-wide transition-colors hover:bg-black/10"
              >
                View GitHub
              </a>
            </div>
          </div>
        </div>

        {/* Middle Row: Massive edge-to-edge SARTHIK wordmark */}
        <div
          ref={wordmarkRef}
          className="mt-14 overflow-hidden py-2 will-change-transform md:mt-20"
        >
          <p className="select-none text-center font-grotesk text-[clamp(4.4rem,21vw,22rem)] font-bold leading-[0.82] tracking-[-0.06em]">
            SARTHIK
          </p>
        </div>

        {/* Bottom Row: metadata bar */}
        <div
          style={{
            borderColor: 'var(--footer-border)',
            color: 'var(--footer-muted)',
          }}
          className="mt-8 grid gap-6 border-t pt-6 text-[11px] leading-relaxed sm:grid-cols-2 lg:grid-cols-12 lg:items-end"
        >
          {/* Col 1 */}
          <div className="lg:col-span-4">
            <p className="font-medium" style={{ color: 'var(--footer-text)' }}>
              Developer &amp; Designer
            </p>
            <p>Kolkata, India</p>
          </div>

          {/* Col 2: Exact Contact Details */}
          <div className="space-y-0.5 lg:col-span-5">
            <p>
              Mail →{' '}
              <a
                href="mailto:sarthik.maity.22.11@gmail.com"
                className="underline underline-offset-2 transition-opacity hover:opacity-75"
                style={{ color: 'var(--footer-text)' }}
              >
                sarthik.maity.22.11@gmail.com
              </a>
            </p>
            <p>
              Instagram →{' '}
              <a
                href="https://www.instagram.com/sarthik.22/"
                target="_blank"
                rel="noreferrer"
                className="underline underline-offset-2 transition-opacity hover:opacity-75"
                style={{ color: 'var(--footer-text)' }}
              >
                @sarthik.22
              </a>
            </p>
            <p>
              GitHub →{' '}
              <a
                href="https://github.com/SARTHIKcodes"
                target="_blank"
                rel="noreferrer"
                className="underline underline-offset-2 transition-opacity hover:opacity-75"
                style={{ color: 'var(--footer-text)' }}
              >
                SARTHIKcodes
              </a>
            </p>
            <p>
              LinkedIn →{' '}
              <a
                href="https://www.linkedin.com/in/sarthik-maity-004a68380"
                target="_blank"
                rel="noreferrer"
                className="underline underline-offset-2 transition-opacity hover:opacity-75"
                style={{ color: 'var(--footer-text)' }}
              >
                sarthik-maity
              </a>
            </p>
          </div>

          {/* Col 3: Copyright & Back to top */}
          <div className="flex flex-col items-start gap-1 lg:col-span-3 lg:items-end">
            <p style={{ color: 'var(--footer-text)' }}>
              © {new Date().getFullYear()} SARTHIK
            </p>
            <button
              type="button"
              onClick={() => onNavigate('#hero')}
              className="underline underline-offset-2 transition-opacity hover:opacity-75"
              style={{ color: 'var(--footer-text)' }}
            >
              Back to top
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
