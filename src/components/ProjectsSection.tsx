import { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  Cpu,
  Database,
  Layers,
  Palette,
  Sparkles,
  Webhook,
  type LucideIcon,
} from 'lucide-react';
import { PageCurtain } from './PageCurtain';

interface ProjectCard {
  id: string;
  title: string;
  description: string;
  href: string;
  icon: LucideIcon;
  accent: string;
  palette: [string, string, string];
}

const PROJECTS: ProjectCard[] = [
  {
    id: '01',
    title: 'RelayKit API Gateway',
    description:
      'Low-latency webhook router and rate-limiting proxy built with Node.js, Express, and PostgreSQL with real-time payload inspection.',
    href: 'https://github.com/SARTHIKcodes',
    icon: Webhook,
    accent: '#42f595',
    palette: ['#0b3b2c', '#1c8c5b', '#42f595'],
  },
  {
    id: '02',
    title: 'Briefline AI Studio',
    description:
      'FastAPI and Python workflow using Pandas & NumPy to turn scattered meeting notes into clean, structured engineering specs.',
    href: 'https://github.com/SARTHIKcodes',
    icon: Cpu,
    accent: '#4dd2ff',
    palette: ['#10254a', '#1b6d8a', '#4dd2ff'],
  },
  {
    id: '03',
    title: 'Canvas Notes App',
    description:
      'Keyboard-first React workspace with tactile motion, spring command palettes, and distraction-free editorial typography.',
    href: 'https://github.com/SARTHIKcodes',
    icon: Layers,
    accent: '#e59a54',
    palette: ['#3d2310', '#8f5522', '#e59a54'],
  },
  {
    id: '04',
    title: 'DataPulse Pipelines',
    description:
      'Automated ETL and analytics scripts written in Python with NumPy and Pandas for fast feature engineering and visualization.',
    href: 'https://github.com/SARTHIKcodes',
    icon: Database,
    accent: '#b47cff',
    palette: ['#25123f', '#653199', '#b47cff'],
  },
  {
    id: '05',
    title: 'PromptForge Tools',
    description:
      'Collection of practical AI developer utilities with deterministic JSON schemas, streaming UI, and clean FastAPI endpoints.',
    href: 'https://github.com/SARTHIKcodes',
    icon: Sparkles,
    accent: '#a3e635',
    palette: ['#1b2e10', '#4d7c1f', '#a3e635'],
  },
  {
    id: '06',
    title: 'Matchday Poster Archive',
    description:
      'High-energy football player posters, halftone compositions, and kinetic video edits crafted in Photoshop.',
    href: 'https://www.instagram.com/sarthik.22/',
    icon: Palette,
    accent: '#f472b6',
    palette: ['#3b122a', '#96296b', '#f472b6'],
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
      className={`pointer-events-none absolute inset-0 h-full w-full transition-opacity duration-500 ${
        active ? 'opacity-90' : 'opacity-0'
      }`}
    />
  );
}

function EthiackCard({ project }: { project: ProjectCard }) {
  const [hovered, setHovered] = useState(false);
  const Icon = project.icon;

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
        className={`pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-black/45 to-black/25 transition-opacity duration-500 ${
          hovered ? 'opacity-100' : 'opacity-0'
        }`}
      />

      {/* Top row: Icon box + Arrow square */}
      <div className="relative z-10 flex items-start justify-between">
        <div
          style={{
            borderColor: hovered ? project.accent : 'var(--border)',
            color: hovered ? project.accent : 'var(--text-muted)',
          }}
          className="flex h-11 w-11 items-center justify-center rounded-xl border bg-black/15 backdrop-blur-sm transition-colors duration-300"
        >
          <Icon className="h-5 w-5" />
        </div>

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
          className={`font-serif text-3xl leading-tight tracking-tight transition-all duration-300 ${
            hovered
              ? '-translate-y-1 text-white'
              : 'translate-y-0 text-[var(--text)]'
          }`}
        >
          {project.title}
        </h3>

        <div
          className={`grid transition-all duration-300 ease-out ${
            hovered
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
            <h2 className="mt-2 font-serif text-[clamp(2.4rem,5vw,4.2rem)] leading-none tracking-tight text-[var(--text)]">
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
