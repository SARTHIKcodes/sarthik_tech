import { useCallback, useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Preloader } from './components/Preloader';
import { HalftoneGrainBackground } from './components/HalftoneGrainBackground';
import { MorphingNav } from './components/MorphingNav';
import { Hero } from './components/Hero';
import { AboutSection } from './components/AboutSection';
import { SkillsSection } from './components/SkillsSection';
import { ProjectsSection } from './components/ProjectsSection';
import { BackgroundRevealFooter } from './components/BackgroundRevealFooter';
import { PageTransition, type TransitionRequest } from './components/PageTransition';

gsap.registerPlugin(ScrollTrigger);

const SECTION_META: Record<string, { label: string; meta: string }> = {
  '#hero': { label: 'Home', meta: '01 / Intro' },
  '#about': { label: 'About Me', meta: '02 / About' },
  '#skills': { label: 'Skills & Stack', meta: '03 / Skills' },
  '#projects': { label: 'Projects', meta: '04 / Projects' },
  '#contact': { label: 'Contact', meta: '05 / Contact' },
};

export function App() {
  const [preloaderDone, setPreloaderDone] = useState(false);
  const [preloaderKey, setPreloaderKey] = useState(0);
  const [transitionRequest, setTransitionRequest] =
    useState<TransitionRequest | null>(null);
  const transitionIdRef = useRef(0);
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    const saved = localStorage.getItem('sarthik-theme');
    return saved === 'light' ? 'light' : 'dark';
  });
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'light') {
      root.classList.add('light');
      root.classList.remove('dark');
    } else {
      root.classList.add('dark');
      root.classList.remove('light');
    }
    localStorage.setItem('sarthik-theme', theme);
  }, [theme]);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    lenis.on('scroll', ScrollTrigger.update);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  const handleNavigate = useCallback((target: string) => {
    const info = SECTION_META[target] ?? {
      label: target.replace('#', ''),
      meta: 'Section',
    };
    transitionIdRef.current += 1;
    setTransitionRequest({
      id: transitionIdRef.current,
      target,
      label: info.label,
      meta: info.meta,
    });
  }, []);

  const handleTransitionMidpoint = useCallback((target: string) => {
    const offset = target === '#hero' ? 0 : -20;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, { immediate: true, offset });
    } else {
      const el = document.querySelector(target);
      el?.scrollIntoView({ behavior: 'auto' });
    }
    ScrollTrigger.refresh();
  }, []);

  const handleTransitionComplete = useCallback(() => {
    setTransitionRequest(null);
  }, []);

  const handleReplayIntro = useCallback(() => {
    window.scrollTo({ top: 0 });
    setPreloaderDone(false);
    setPreloaderKey((k) => k + 1);
  }, []);

  const handleToggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  return (
    <div className="relative min-h-screen bg-[var(--bg)] text-[var(--text)] transition-colors duration-500 selection:bg-[var(--accent)]/30">
      {!preloaderDone && (
        <Preloader
          key={preloaderKey}
          onComplete={() => setPreloaderDone(true)}
        />
      )}

      <PageTransition
        request={transitionRequest}
        onMidpoint={handleTransitionMidpoint}
        onComplete={handleTransitionComplete}
      />

      <HalftoneGrainBackground />

      <MorphingNav
        theme={theme}
        onToggleTheme={handleToggleTheme}
        onNavigate={handleNavigate}
        onReplayIntro={handleReplayIntro}
      />

      <main className="relative z-10">
        <Hero ready={preloaderDone} onNavigate={handleNavigate} />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection />
        <BackgroundRevealFooter onNavigate={handleNavigate} />
      </main>
    </div>
  );
}

export default App;
