import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Moon, RotateCcw, Sun } from 'lucide-react';

interface MorphingNavProps {
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
  onNavigate: (target: string) => void;
  onReplayIntro: () => void;
}

const NAV_ITEMS = [
  { label: 'About', href: '#about', meta: '01' },
  { label: 'Skills', href: '#skills', meta: '02' },
  { label: 'Projects', href: '#projects', meta: '03' },
  { label: 'Contact', href: '#contact', meta: '04' },
];

export function MorphingNav({
  theme,
  onToggleTheme,
  onNavigate,
  onReplayIntro,
}: MorphingNavProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [hoveredHref, setHoveredHref] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLinkClick = (href: string) => {
    setIsOpen(false);
    onNavigate(href);
  };

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50 flex justify-center px-4 pt-4 md:pt-6">
      <motion.nav
        layout
        initial={{ y: -24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{
          layout: {
            type: 'spring',
            stiffness: 340,
            damping: 22,
            mass: 0.85,
          },
          y: { type: 'spring', stiffness: 260, damping: 24 },
          opacity: { duration: 0.45 },
        }}
        style={{
          borderRadius: isOpen ? 20 : 14,
          backgroundColor: isOpen ? 'var(--nav-bg-open)' : 'var(--nav-bg)',
          borderColor:
            scrolled || isOpen
              ? 'var(--nav-glass-border-strong)'
              : 'var(--nav-glass-border)',
          boxShadow: isOpen
            ? 'var(--nav-glass-highlight), 0 24px 64px rgba(0,0,0,0.38)'
            : 'var(--nav-glass-highlight), 0 12px 36px rgba(0,0,0,0.22)',
        }}
        className={`pointer-events-auto relative overflow-hidden border backdrop-blur-2xl backdrop-saturate-150 transition-shadow duration-300 ${
          isOpen
            ? 'w-[min(92vw,440px)]'
            : 'w-[min(92vw,320px)]'
        }`}
      >
        {/* Top Bar */}
        <motion.div
          layout="position"
          className="flex items-center justify-between px-4 py-2.5 md:px-5"
        >
          <button
            type="button"
            onClick={() => handleLinkClick('#hero')}
            className="group flex items-center gap-2.5 text-left focus:outline-none"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--accent)] opacity-70" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--accent)]" />
            </span>
            <span className="font-grotesk text-lg font-bold tracking-[0.08em] text-[var(--text)] transition-colors group-hover:text-[var(--accent)]">
              SARTHIK
            </span>
          </button>

          <div className="flex items-center gap-2">
            {/* Dark / Light Mode Toggle */}
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={
                theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'
              }
              title={theme === 'dark' ? 'Light mode' : 'Dark mode'}
              className="flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--nav-glass-border)] bg-[var(--surface-tint)] text-[var(--text)] transition-colors hover:border-[var(--nav-glass-border-strong)] hover:bg-[var(--surface-tint-hover)] focus:outline-none"
            >
              <AnimatePresence mode="wait" initial={false}>
                {theme === 'dark' ? (
                  <motion.span
                    key="sun"
                    initial={{ rotate: -60, scale: 0.6, opacity: 0 }}
                    animate={{ rotate: 0, scale: 1, opacity: 1 }}
                    exit={{ rotate: 60, scale: 0.6, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <Sun className="h-3.5 w-3.5" />
                  </motion.span>
                ) : (
                  <motion.span
                    key="moon"
                    initial={{ rotate: 60, scale: 0.6, opacity: 0 }}
                    animate={{ rotate: 0, scale: 1, opacity: 1 }}
                    exit={{ rotate: -60, scale: 0.6, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <Moon className="h-3.5 w-3.5" />
                  </motion.span>
                )}
              </AnimatePresence>
            </button>

            {/* Icon-only Morphing Menu Toggle (no "Menu" text) */}
            <button
              type="button"
              onClick={() => setIsOpen((prev) => !prev)}
              aria-expanded={isOpen}
              aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--nav-glass-border)] bg-[var(--surface-tint)] text-[var(--text)] transition-colors hover:border-[var(--nav-glass-border-strong)] hover:bg-[var(--surface-tint-hover)] focus:outline-none"
            >
              <span className="relative flex h-3.5 w-3.5 items-center justify-center">
                <motion.span
                  animate={{
                    rotate: isOpen ? 45 : 0,
                    y: isOpen ? 0 : -2.5,
                  }}
                  transition={{ type: 'spring', stiffness: 420, damping: 24 }}
                  className="absolute h-[1.5px] w-3.5 rounded-full bg-current"
                />
                <motion.span
                  animate={{
                    rotate: isOpen ? -45 : 0,
                    y: isOpen ? 0 : 2.5,
                  }}
                  transition={{ type: 'spring', stiffness: 420, damping: 24 }}
                  className="absolute h-[1.5px] w-3.5 rounded-full bg-current"
                />
              </span>
            </button>
          </div>
        </motion.div>

        {/* Expanded Morphing Menu Content */}
        <AnimatePresence initial={false}>
          {isOpen && (
            <motion.div
              key="nav-drawer"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{
                height: { type: 'spring', stiffness: 320, damping: 24, mass: 0.8 },
                opacity: { duration: 0.2 },
              }}
              className="overflow-hidden"
            >
              <div className="border-t border-[var(--border)] px-3 pb-3 pt-2">
                <ul className="space-y-1">
                  {NAV_ITEMS.map((item, idx) => (
                    <motion.li
                      key={item.href}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 4 }}
                      transition={{
                        delay: 0.04 + idx * 0.035,
                        type: 'spring',
                        stiffness: 380,
                        damping: 26,
                      }}
                    >
                      <button
                        type="button"
                        onMouseEnter={() => setHoveredHref(item.href)}
                        onMouseLeave={() => setHoveredHref(null)}
                        onClick={() => handleLinkClick(item.href)}
                        className="relative flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-left transition-colors focus:outline-none"
                      >
                        {hoveredHref === item.href && (
                          <motion.span
                            layoutId="nav-hover-pill"
                            transition={{
                              type: 'spring',
                              stiffness: 420,
                              damping: 28,
                            }}
                            className="absolute inset-0 rounded-xl bg-[var(--surface-tint-hover)]"
                          />
                        )}
                        <span className="relative flex items-baseline gap-3">
                          <span className="font-sans text-[11px] tabular-nums text-[var(--text-subtle)]">
                            {item.meta}
                          </span>
                          <span className="font-serif text-2xl tracking-tight text-[var(--text)]">
                            {item.label}
                          </span>
                        </span>
                        <ArrowUpRight className="relative h-4 w-4 text-[var(--text-subtle)]" />
                      </button>
                    </motion.li>
                  ))}
                </ul>

                <div className="mt-3 flex items-center justify-between border-t border-[var(--border)] px-3 pt-3 text-xs text-[var(--text-subtle)]">
                  <span>{theme === 'dark' ? 'Dark Mode' : 'Light Mode'}</span>
                  <button
                    type="button"
                    onClick={() => {
                      setIsOpen(false);
                      onReplayIntro();
                    }}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--nav-glass-border)] px-2.5 py-1 text-[11px] text-[var(--text)] transition-colors hover:border-[var(--nav-glass-border-strong)]"
                  >
                    <RotateCcw className="h-3 w-3" />
                    Replay Intro
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>
    </header>
  );
}
