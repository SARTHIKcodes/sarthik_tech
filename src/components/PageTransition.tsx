import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

export interface TransitionRequest {
  id: number;
  target: string;
  label: string;
  meta: string;
}

interface PageTransitionProps {
  request: TransitionRequest | null;
  onMidpoint: (target: string) => void;
  onComplete: () => void;
}

const EASE_PDA: [number, number, number, number] = [0.76, 0, 0.24, 1];

/**
 * Full-viewport top-down curtain wipe transition inspired by PDA Architecture.
 * Dims the outgoing page, slides down from the top to cover & jump to the
 * target section, then continues sliding down to reveal the incoming page.
 */
export function PageTransition({
  request,
  onMidpoint,
  onComplete,
}: PageTransitionProps) {
  useEffect(() => {
    if (!request) return;

    const midTimer = window.setTimeout(() => {
      onMidpoint(request.target);
    }, 520);

    const endTimer = window.setTimeout(() => {
      onComplete();
    }, 1100);

    return () => {
      window.clearTimeout(midTimer);
      window.clearTimeout(endTimer);
    };
  }, [request, onMidpoint, onComplete]);

  return (
    <AnimatePresence>
      {request && (
        <div
          key={request.id}
          aria-hidden="true"
          className="pointer-events-auto fixed inset-0 z-[90] overflow-hidden"
        >
          {/* Dimming scrim over outgoing page */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 0.55, 0.55, 0] }}
            transition={{
              duration: 1.08,
              times: [0, 0.42, 0.55, 1],
              ease: 'easeInOut',
            }}
            className="absolute inset-0 bg-black"
          />

          {/* Top-down sliding curtain */}
          <motion.div
            initial={{ y: '-100%' }}
            animate={{ y: ['-100%', '0%', '0%', '100%'] }}
            transition={{
              duration: 1.08,
              times: [0, 0.46, 0.54, 1],
              ease: EASE_PDA,
            }}
            style={{
              backgroundColor: 'var(--bg-elevated)',
              boxShadow: '0 24px 80px rgba(0, 0, 0, 0.55)',
            }}
            className="absolute inset-0 flex flex-col justify-between border-y border-[var(--border-strong)] px-6 py-10 md:px-12 lg:px-20"
          >
            <div className="flex items-center justify-between text-xs uppercase tracking-[0.24em] text-[var(--text-subtle)]">
              <span>SARTHIK</span>
              <span>{request.meta}</span>
            </div>

            <div className="my-auto">
              <p className="text-xs font-medium uppercase tracking-[0.24em] text-[var(--accent)]">
                Navigating to
              </p>
              <h2 className="mt-2 font-display text-[clamp(2.8rem,6.5vw,5.25rem)] leading-none tracking-[0.02em] text-[var(--text)]">
                {request.label}
              </h2>
            </div>

            <div className="flex items-center justify-between border-t border-[var(--border)] pt-4 text-xs uppercase tracking-[0.2em] text-[var(--text-subtle)]">
              <span>00 / Transition</span>
              <span>{request.target}</span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
