import { useEffect, useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function BackgroundLaptop() {
  const wrapperRef = useRef<HTMLDivElement>(null);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const smoothX = useSpring(mouseX, { stiffness: 65, damping: 20, mass: 0.8 });
  const smoothY = useSpring(mouseY, { stiffness: 65, damping: 20, mass: 0.8 });

  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-8, 8]);
  const rotateX = useTransform(smoothY, [-0.5, 0.5], [6, -6]);
  const translateX = useTransform(smoothX, [-0.5, 0.5], [-14, 14]);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const x = e.clientX / window.innerWidth - 0.5;
      const y = e.clientY / window.innerHeight - 0.5;
      mouseX.set(x);
      mouseY.set(y);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [mouseX, mouseY]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (!wrapperRef.current) return;

      gsap.to(wrapperRef.current, {
        y: 120,
        scale: 0.94,
        opacity: 0.2,
        ease: 'none',
        scrollTrigger: {
          trigger: '#hero',
          start: 'top top',
          end: 'bottom top',
          scrub: 1.2,
        },
      });
    }, wrapperRef);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={wrapperRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 flex items-center justify-center overflow-hidden"
    >
      {/* Ambient glow emitted by the laptop screen */}
      <div
        className="absolute right-[8%] top-[24%] h-[380px] w-[480px] rounded-full opacity-35 blur-[110px] md:right-[12%]"
        style={{
          background:
            'radial-gradient(circle, rgba(229,154,84,0.34) 0%, rgba(91,110,225,0.22) 50%, transparent 75%)',
        }}
      />

      {/* 3D Perspective Laptop */}
      <motion.div
        style={{
          perspective: 1400,
          rotateY,
          rotateX,
          x: translateX,
        }}
        animate={{
          y: [-6, 6, -6],
        }}
        transition={{
          y: {
            duration: 7,
            repeat: Infinity,
            ease: 'easeInOut',
          },
        }}
        className="relative -mr-[6vw] mt-10 w-[min(92vw,760px)] opacity-[0.42] md:mr-[-10vw] md:mt-6 md:opacity-[0.52]"
      >
        <div
          className="relative"
          style={{
            transform: 'rotateZ(-6deg) rotateY(-14deg) rotateX(8deg)',
            transformStyle: 'preserve-3d',
          }}
        >
          {/* Laptop Lid / Display */}
          <div className="relative mx-auto w-[84%] rounded-t-[20px] border border-white/15 bg-gradient-to-b from-[#1d1e24] via-[#131419] to-[#0d0e12] p-[10px] shadow-[0_30px_90px_rgba(0,0,0,0.75)] md:p-[14px]">
            {/* Camera notch */}
            <div className="mx-auto mb-1.5 flex h-1.5 w-16 items-center justify-center rounded-full bg-black/70">
              <span className="h-1 w-1 rounded-full bg-emerald-400/50" />
            </div>

            {/* Screen glass */}
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[10px] border border-white/10 bg-[#0b0c10]">
              {/* Screen gradient glow */}
              <div
                className="absolute inset-0"
                style={{
                  background:
                    'linear-gradient(135deg, rgba(229,154,84,0.14) 0%, rgba(15,16,22,0.92) 45%, rgba(91,110,225,0.16) 100%)',
                }}
              />

              {/* Subtle UI / Code Editor mockup inside the background laptop */}
              <div className="relative flex h-full flex-col justify-between p-4 md:p-6">
                {/* Window controls */}
                <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
                  <div className="flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-white/20" />
                    <span className="h-2 w-2 rounded-full bg-white/15" />
                    <span className="h-2 w-2 rounded-full bg-white/10" />
                  </div>
                  <div className="h-2 w-24 rounded-full bg-white/10" />
                  <div className="h-2 w-8 rounded-full bg-[#e59a54]/30" />
                </div>

                {/* Abstract code + UI preview columns */}
                <div className="my-auto grid grid-cols-12 gap-3 py-3">
                  {/* Left sidebar */}
                  <div className="col-span-3 space-y-2 border-r border-white/10 pr-2">
                    <div className="h-2 w-3/4 rounded bg-white/15" />
                    <div className="h-2 w-1/2 rounded bg-white/10" />
                    <div className="h-2 w-5/6 rounded bg-[#e59a54]/30" />
                    <div className="h-2 w-2/3 rounded bg-white/10" />
                    <div className="h-2 w-3/5 rounded bg-white/10" />
                  </div>

                  {/* Center code lines */}
                  <div className="col-span-5 space-y-2">
                    <div className="h-2 w-4/5 rounded bg-[#5b6ee1]/35" />
                    <div className="h-2 w-full rounded bg-white/12" />
                    <div className="h-2 w-2/3 rounded bg-white/10" />
                    <div className="h-2 w-5/6 rounded bg-[#e59a54]/25" />
                    <div className="h-2 w-1/2 rounded bg-white/10" />
                    <div className="h-2 w-3/4 rounded bg-white/12" />
                  </div>

                  {/* Right AI / API card preview */}
                  <div className="col-span-4 flex flex-col justify-between rounded-lg border border-white/10 bg-white/[0.03] p-2.5">
                    <div className="flex items-center justify-between">
                      <span className="h-2 w-10 rounded bg-[#e59a54]/40" />
                      <span className="h-2 w-2 rounded-full bg-emerald-400/60" />
                    </div>
                    <div className="space-y-1.5">
                      <div className="h-1.5 w-full rounded bg-white/15" />
                      <div className="h-1.5 w-4/5 rounded bg-white/10" />
                    </div>
                    <div className="h-5 w-full rounded bg-gradient-to-r from-[#e59a54]/25 to-[#5b6ee1]/25" />
                  </div>
                </div>

                {/* Status bar */}
                <div className="flex items-center justify-between border-t border-white/10 pt-2">
                  <div className="h-1.5 w-16 rounded bg-white/15" />
                  <div className="h-1.5 w-12 rounded bg-white/10" />
                </div>
              </div>

              {/* Glass reflection diagonal */}
              <div
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    'linear-gradient(115deg, rgba(255,255,255,0.08) 0%, transparent 42%, transparent 100%)',
                }}
              />
            </div>
          </div>

          {/* Hinge */}
          <div className="mx-auto h-2 w-[86%] rounded-b-sm bg-gradient-to-b from-[#2b2d35] to-[#121318] shadow-inner" />

          {/* Laptop Base / Keyboard Deck */}
          <div
            className="relative mx-auto h-[72px] w-[96%] rounded-b-[18px] rounded-t-[4px] border border-white/15 bg-gradient-to-b from-[#24262d] via-[#17181d] to-[#0f1014] shadow-[0_35px_70px_rgba(0,0,0,0.85)] md:h-[96px]"
            style={{
              transform: 'rotateX(58deg)',
              transformOrigin: 'top center',
            }}
          >
            {/* Keyboard recess */}
            <div className="mx-auto mt-2.5 h-[42%] w-[78%] rounded-md border border-white/5 bg-[#0b0c10]/85 p-1.5">
              <div className="grid h-full grid-cols-12 gap-1 opacity-60">
                {Array.from({ length: 36 }).map((_, i) => (
                  <div key={i} className="rounded-[2px] bg-white/10" />
                ))}
              </div>
            </div>

            {/* Trackpad */}
            <div className="mx-auto mt-2 h-[30%] w-[28%] rounded-md border border-white/10 bg-white/[0.03]" />

            {/* Thumb notch on front lip */}
            <div className="mx-auto mt-1 h-1 w-16 rounded-full bg-white/15" />
          </div>
        </div>
      </motion.div>
    </div>
  );
}
