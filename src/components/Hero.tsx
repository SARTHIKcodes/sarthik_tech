import { motion } from 'framer-motion';
import { ArrowDownRight } from 'lucide-react';
import heroBg from '../assets/hero-bg.jpg';

interface HeroProps {
  ready: boolean;
  onNavigate: (target: string) => void;
}

export function Hero({ ready, onNavigate }: HeroProps) {
  return (
    <section
      id="hero"
      className="relative flex min-h-screen flex-col justify-center overflow-hidden px-6 py-24 md:px-12 lg:px-20"
    >
      {/* Background Image Layer */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
      >
        <img
          src={heroBg}
          alt=""
          className="h-full w-full scale-[1.03] object-cover object-center transition-opacity duration-500"
          style={{ opacity: 'var(--hero-bg-opacity)' }}
        />
        <div
          className="absolute inset-0 transition-opacity duration-500"
          style={{ background: 'var(--hero-bg-fade)' }}
        />
      </div>

      {/* Main Editorial Hero Content */}
      <div className="relative z-10 max-w-4xl">
        <motion.h1
          initial={{ opacity: 0, y: 28 }}
          animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 28 }}
          transition={{ duration: 0.9, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="font-editorial text-[clamp(2.9rem,7.4vw,6.25rem)] font-bold leading-[1.02] tracking-[-0.03em] text-[var(--text)]"
        >
          Turning messy ideas into{' '}
          <span className="text-[var(--accent)]">clean, shipped</span>{' '}
          projects.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.85, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
          className="mt-6 max-w-xl font-sans text-base leading-relaxed text-[var(--text-muted)] md:text-xl"
        >
          Developer focused on UI polish, APIs, and practical AI tools.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
          transition={{ duration: 0.8, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="mt-10 flex flex-wrap items-center gap-4"
        >
          <button
            type="button"
            onClick={() => onNavigate('#projects')}
            className="group inline-flex items-center gap-2.5 rounded-full bg-[var(--text)] px-6 py-3 text-sm font-medium text-[var(--bg)] transition-transform duration-300 hover:scale-[1.03] active:scale-[0.98]"
          >
            <span>Explore shipped work</span>
            <ArrowDownRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
          </button>

          <button
            type="button"
            onClick={() => onNavigate('#contact')}
            className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--surface-tint)] px-6 py-3 text-sm font-medium text-[var(--text)] backdrop-blur-md transition-colors hover:bg-[var(--surface-tint-hover)]"
          >
            Get in touch
          </button>
        </motion.div>
      </div>
    </section>
  );
}
