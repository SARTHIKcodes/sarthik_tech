import { PageCurtain } from './PageCurtain';
import { AboutAbstractObject } from './AboutAbstractObject';

export function AboutSection() {
  return (
    <PageCurtain id="about" zIndex={20} className="px-6 py-28 md:px-12 lg:px-20">
      {/* Abstract kinetic 3D object in the background (no photos) */}
      <AboutAbstractObject />

      <div className="relative z-10 mx-auto max-w-6xl">
        <div className="choreo-text flex flex-wrap items-center justify-between gap-4 border-b border-[var(--border)] pb-6">
          <span className="text-xs font-medium uppercase tracking-[0.24em] text-[var(--accent)]">
            A LITTLE INTRODUCTION
          </span>
          <span className="text-xs uppercase tracking-[0.2em] text-[var(--text-subtle)]">
            02 / About Me
          </span>
        </div>

        <div className="mt-14 max-w-3xl">
          <h2 className="choreo-text font-serif text-[clamp(2.9rem,6vw,5.25rem)] leading-[0.96] tracking-tight text-[var(--text)]">
            WHO I AM?
          </h2>

          <div className="choreo-text mt-8 flex flex-wrap gap-3">
            <div className="inline-flex items-center rounded-full border border-[var(--border)] bg-[var(--surface-tint)] px-4 py-2 text-xs tracking-[0.14em] text-[var(--text)] backdrop-blur-md">
              BASED IN: KOLKATA, INDIA
            </div>
            <div className="inline-flex items-center rounded-full border border-[var(--border)] bg-[var(--surface-tint)] px-4 py-2 text-xs tracking-[0.14em] text-[var(--text)] backdrop-blur-md">
              FOCUS: DESIGN &amp; TECHNOLOGY
            </div>
          </div>

          <div className="mt-10 space-y-6 font-sans text-base leading-relaxed text-[var(--text-muted)] md:text-xl md:leading-relaxed">
            <p className="choreo-text">
              Hi, I&apos;m Sarthik Maity, from Kolkata, with a foot in two
              different worlds: Technology and Design. Currently, I&apos;m
              pursuing my Bachelor&apos;s in CSE (AI &amp; Machine Learning).
              While I spend a lot of my time understanding algorithms and data,
              I&apos;ve always believed that even the best tech needs to look
              good. That&apos;s where my creative side comes in.
            </p>
            <p className="choreo-text">
              When I&apos;m not coding, you&apos;ll usually find me in Photoshop
              or editing videos. I&apos;m a huge football fan, and most of my
              design work is centered around that — creating high-energy posters
              of my favorite players.
            </p>
          </div>
        </div>
      </div>
    </PageCurtain>
  );
}
