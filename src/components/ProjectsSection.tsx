import { useEffect, useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { PageCurtain } from './PageCurtain';

interface ProjectCard {
  id: string;
  title: string;
  description: string;
  href: string;
  accent: string;
  palette: [string, string, string];
}

const PROJECTS: ProjectCard[] = [
  {
    id: '01',
    title: 'artportfolio-sarthik',
    description:
      'A React + Vite conversion of the original Sarthik art portfolio. The original visual direction, image assets, galleries, and contact links are retained, with an animation layer added.',
    href: 'https://github.com/SARTHIKcodes/artportfolio_v2',
    accent: '#42f595',
    palette: ['#0b3b2c', '#1c8c5b', '#42f595'],
  },
  {
    id: '02',
    title: 'STRIDE AI - Universal Shopping',
    description:
      'STRIDE AI is a full-stack e-commerce shopping application with an Express/Prisma API, a SQLite database, and a React/Vite storefront. It includes catalog browsing, authentication, carts, wishlists, orders, an admin dashboard, product discovery, comparisons, and optional live shopping search.',
    href: 'https://github.com/SARTHIKcodes/STRIDE-Shopping-v2',
    accent: '#4dd2ff',
    palette: ['#10254a', '#1b6d8a', '#4dd2ff'],
  },
  {
    id: '03',
    title: 'SkillBeacon',
    description:
      'SkillBeacon is a student--company platform designed to connect students with jobs and internships based on their skills, projects, certifications, and profile information.',
    href: 'https://github.com/SARTHIKcodes/SkillBeacon',
    accent: '#e59a54',
    palette: ['#3d2310', '#8f5522', '#e59a54'],
  },
  {
    id: '04',
    title: 'Custom Valentine Website',
    description:
      'A cute, interactive Valentine’s Day website built with love, creativity, and a bit of playful coding.This project was originally created as a personal Valentine website and later turned into a small service after people showed interest.',
    href: 'https://github.com/SARTHIKcodes',
    accent: '#b47cff',
    palette: ['#25123f', '#653199', '#b47cff'],
  },
];

/**
 * Animated pixelated mosaic gradient canvas matching the ethiack hover card effect.
 */
function PixelMosaicCanvas({
  active,
  palette,
}: {
  active: boolean;
  palette: [string, string, string];
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const cols = 14;
    const rows = 10;
    canvas.width = cols;
    canvas.height = rows;

    let rafId = 0;
    let frame = 0;

    const hexToRgb = (hex: string) => {
      const clean = hex.replace('#', '');
      return [
        parseInt(clean.slice(0, 2), 16),
        parseInt(clean.slice(2, 4), 16),
        parseInt(clean.slice(4, 6), 16),
      ];
    };

    const c0 = hexToRgb(palette[0]);
    const c1 = hexToRgb(palette[1]);
    const c2 = hexToRgb(palette[2]);

    const lerp = (a: number, b: number, t: number) => Math.round(a + (b - a) * t);

    const draw = () => {
      frame += 0.032;
      for (let y = 0; y < rows; y++) {
        for (let x = 0; x < cols; x++) {
          const v =
            (Math.sin(x * 0.48 + frame) +
              Math.cos(y * 0.56 - frame * 0.85) +
              Math.sin((x + y) * 0.35 + frame * 0.6)) /
            3;
          const t = Math.max(0, Math.min(1, v * 0.5 + 0.5));
          const r =
            t < 0.5
              ? lerp(c0[0], c1[0], t * 2)
              : lerp(c1[0], c2[0], (t - 0.5) * 2);
          const g =
            t < 0.5
              ? lerp(c0[1], c1[1], t * 2)
              : lerp(c1[1], c2[1], (t - 0.5) * 2);
          const b =
            t < 0.5
              ? lerp(c0[2], c1[2], t * 2)
              : lerp(c1[2], c2[2], (t - 0.5) * 2);

          ctx.fillStyle = `rgb(${r},${g},${b})`;
          ctx.fillRect(x, y, 1, 1);
        }
      }
      if (active) {
        rafId = requestAnimationFrame(draw);
      }
    };

    draw();

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [active, palette]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{ imageRendering: 'pixelated' }}
      className={`pointer-events-none absolute inset-0 h-full w-full transition-opacity duration-500 ${active ? 'opacity-90' : 'opacity-0'
        }`}
    />
  );
}

function EthiackCard({ project }: { project: ProjectCard }) {
  const [hovered, setHovered] = useState(false);

  return (
    <a
      href={project.href}
      target="_blank"
      rel="noreferrer"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="choreo-text group relative flex min-h-[290px] flex-col justify-between overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] p-6 transition-colors duration-300 hover:border-transparent"
    >
      {/* Pixelated animated gradient canvas on hover */}
      <PixelMosaicCanvas active={hovered} palette={project.palette} />

      {/* Subtle dark legibility wash when mosaic is active */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-black/45 to-black/25 transition-opacity duration-500 ${hovered ? 'opacity-100' : 'opacity-0'
          }`}
      />

      {/* Top row: Arrow square */}
      <div className="relative z-10 flex items-start justify-end">
        <div
          style={{
            backgroundColor: hovered ? project.accent : 'transparent',
            borderColor: hovered ? project.accent : 'var(--border)',
            color: hovered ? '#09090b' : 'var(--text)',
          }}
          className="flex h-9 w-9 items-center justify-center rounded-lg border transition-all duration-300"
        >
          <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
        </div>
      </div>

      {/* Bottom row: Title slides up on hover to reveal description */}
      <div className="relative z-10 mt-12">
        <h3
          className={`font-editorial text-2xl font-semibold leading-tight tracking-tight transition-all duration-300 ${hovered
            ? '-translate-y-1 text-white'
            : 'translate-y-0 text-[var(--text)]'
            }`}
        >
          {project.title}
        </h3>

        <div
          className={`grid transition-all duration-300 ease-out ${hovered
            ? 'mt-2.5 grid-rows-[1fr] opacity-100'
            : 'mt-0 grid-rows-[0fr] opacity-0'
            }`}
        >
          <p className="overflow-hidden font-sans text-xs leading-relaxed text-white/85">
            {project.description}
          </p>
        </div>
      </div>
    </a>
  );
}

export function ProjectsSection() {
  return (
    <PageCurtain id="projects" zIndex={40} className="px-6 py-24 md:px-12 lg:px-20">
      <div className="mx-auto max-w-6xl">
        <div className="choreo-text flex flex-wrap items-end justify-between gap-4 border-b border-[var(--border)] pb-6">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.24em] text-[var(--accent)]">
              Selected Projects
            </p>
            <h2 className="mt-2 font-display text-[clamp(2.5rem,5.2vw,4.4rem)] leading-none tracking-[0.02em] text-[var(--text)]">
              Shipped builds &amp; experiments.
            </h2>
          </div>
          <span className="text-xs uppercase tracking-[0.2em] text-[var(--text-subtle)]">
            04 / Projects
          </span>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {PROJECTS.map((project) => (
            <EthiackCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </PageCurtain>
  );
}
