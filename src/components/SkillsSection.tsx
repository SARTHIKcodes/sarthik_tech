import { useState, type ReactNode } from 'react';
import { PageCurtain } from './PageCurtain';

interface SkillEntry {
  name: string;
  logo: ReactNode;
}

interface SkillGroup {
  category: string;
  isFocus?: boolean;
  skills: SkillEntry[];
}

const SKILL_GROUPS: SkillGroup[] = [
  {
    category: 'AI & Machine Learning',
    isFocus: true,
    skills: [
      {
        name: 'Python',
        logo: (
          <svg viewBox="0 0 128 128" className="h-7 w-7">
            <linearGradient id="pyA" x1="12%" y1="12%" x2="80%" y2="80%">
              <stop offset="0%" stopColor="#387EB8" />
              <stop offset="100%" stopColor="#366994" />
            </linearGradient>
            <linearGradient id="pyB" x1="15%" y1="15%" x2="85%" y2="85%">
              <stop offset="0%" stopColor="#FFE052" />
              <stop offset="100%" stopColor="#FFC331" />
            </linearGradient>
            <path
              fill="url(#pyA)"
              d="M63.4 10.6c-27.7 0-26 12-26 12l.1 12.4h26.4v3.7H27S9.3 36.7 9.3 64.5s15.4 26.8 15.4 26.8H34V78.4s-.5-15.4 15.2-15.4h26.2s14.7.2 14.7-14.2V24.9s2.2-14.3-26.7-14.3zM48.8 18.8c2.6 0 4.7 2.1 4.7 4.7s-2.1 4.7-4.7 4.7-4.7-2.1-4.7-4.7 2.1-4.7 4.7-4.7z"
            />
            <path
              fill="url(#pyB)"
              d="M64.6 117.4c27.7 0 26-12 26-12l-.1-12.4H64.1v-3.7H101s17.7 2 17.7-25.8S103.3 36.7 103.3 36.7H94v12.9s.5 15.4-15.2 15.4H52.6s-14.7-.2-14.7 14.2v23.9s-2.2 14.3 26.7 14.3zm14.6-8.2c-2.6 0-4.7-2.1-4.7-4.7s2.1-4.7 4.7-4.7 4.7 2.1 4.7 4.7-2.1 4.7-4.7 4.7z"
            />
          </svg>
        ),
      },
      {
        name: 'NumPy',
        logo: (
          <svg viewBox="0 0 128 128" className="h-7 w-7">
            <path
              fill="#4DABCF"
              d="M64 12L110 38v52L64 116 18 90V38L64 12z"
            />
            <path
              fill="#4D77CF"
              d="M64 12L110 38 64 64 18 38 64 12z"
            />
            <path
              fill="#2B5B84"
              d="M64 64L110 38v52L64 116V64z"
            />
            <path
              fill="#FFFFFF"
              d="M36 53l12 7v26l-12-7V53zm28 16l28-16v14l-14 8v12l-14 8V69z"
              opacity="0.92"
            />
          </svg>
        ),
      },
      {
        name: 'Pandas',
        logo: (
          <svg viewBox="0 0 128 128" className="h-7 w-7">
            <rect x="28" y="14" width="14" height="36" rx="2" fill="#150458" className="dark:fill-[#e8e6f3]" />
            <rect x="28" y="56" width="14" height="16" rx="2" fill="#E70488" />
            <rect x="28" y="78" width="14" height="36" rx="2" fill="#150458" className="dark:fill-[#e8e6f3]" />
            <rect x="57" y="28" width="14" height="36" rx="2" fill="#150458" className="dark:fill-[#e8e6f3]" />
            <rect x="57" y="70" width="14" height="16" rx="2" fill="#FFCA00" />
            <rect x="57" y="92" width="14" height="22" rx="2" fill="#150458" className="dark:fill-[#e8e6f3]" />
            <rect x="86" y="14" width="14" height="100" rx="2" fill="#7B61FF" />
          </svg>
        ),
      },
      {
        name: 'FastAPI',
        logo: (
          <svg viewBox="0 0 128 128" className="h-7 w-7">
            <circle cx="64" cy="64" r="56" fill="#009688" />
            <path
              fill="#FFFFFF"
              d="M68.5 22L36 69h24l-5.5 37L92 59H67l1.5-37z"
            />
          </svg>
        ),
      },
    ],
  },
  {
    category: 'Backend & APIs',
    skills: [
      {
        name: 'Node.js',
        logo: (
          <svg viewBox="0 0 128 128" className="h-7 w-7">
            <path
              fill="#539E43"
              d="M64 8l48 27.7v55.6L64 119 16 91.3V35.7L64 8z"
            />
            <path
              fill="#3E863D"
              d="M64 8l48 27.7v55.6L64 119V8z"
            />
            <path
              fill="#FFFFFF"
              d="M45 83V45h8l22 25V45h8v38h-8L53 58v25h-8z"
            />
          </svg>
        ),
      },
      {
        name: 'Express',
        logo: (
          <svg viewBox="0 0 128 128" className="h-7 w-7">
            <rect
              x="10"
              y="22"
              width="108"
              height="84"
              rx="18"
              fill="none"
              stroke="var(--text)"
              strokeWidth="7"
            />
            <path
              fill="none"
              stroke="var(--text)"
              strokeWidth="8"
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M32 64h28M32 48h26M32 80h28M74 48l22 32M96 48L74 80"
            />
          </svg>
        ),
      },
      {
        name: 'PostgreSQL',
        logo: (
          <svg viewBox="0 0 128 128" className="h-7 w-7">
            <path
              fill="#336791"
              d="M95.5 23.5c-9-7.5-20-9.5-31.5-9.5S41.5 16 32.5 23.5C22.2 32 18 45.2 20.5 59.5c2 11.4 8.5 22.8 18.8 29.2l4.2 19.5c.7 3.3 3.6 5.8 7 5.8h4.5c2.9 0 5.3-2.1 5.8-5l1.5-9.2h3.4l1.5 9.2c.5 2.9 2.9 5 5.8 5h4.5c3.4 0 6.3-2.5 7-5.8l4.2-19.5c10.3-6.4 16.8-17.8 18.8-29.2 2.5-14.3-1.7-27.5-12-36z"
            />
            <circle cx="48" cy="52" r="6" fill="#FFFFFF" />
            <circle cx="80" cy="52" r="6" fill="#FFFFFF" />
            <circle cx="49" cy="52" r="2.8" fill="#1b3a54" />
            <circle cx="79" cy="52" r="2.8" fill="#1b3a54" />
            <path
              fill="none"
              stroke="#FFFFFF"
              strokeWidth="6"
              strokeLinecap="round"
              d="M64 61v22c0 5-3 9-8 9"
            />
          </svg>
        ),
      },
    ],
  },
  {
    category: 'Frontend & UI',
    skills: [
      {
        name: 'React',
        logo: (
          <svg viewBox="0 0 128 128" className="h-7 w-7" fill="none">
            <circle cx="64" cy="64" r="10.5" fill="#61DAFB" />
            <ellipse
              cx="64"
              cy="64"
              rx="50"
              ry="19"
              stroke="#61DAFB"
              strokeWidth="6.5"
            />
            <ellipse
              cx="64"
              cy="64"
              rx="50"
              ry="19"
              stroke="#61DAFB"
              strokeWidth="6.5"
              transform="rotate(60 64 64)"
            />
            <ellipse
              cx="64"
              cy="64"
              rx="50"
              ry="19"
              stroke="#61DAFB"
              strokeWidth="6.5"
              transform="rotate(120 64 64)"
            />
          </svg>
        ),
      },
      {
        name: 'JavaScript',
        logo: (
          <svg viewBox="0 0 128 128" className="h-7 w-7">
            <rect width="108" height="108" x="10" y="10" rx="14" fill="#F7DF1E" />
            <path
              fill="#111111"
              d="M71 91.5c2.2 3.6 5.1 6.3 10.2 6.3 4.3 0 7-2.1 7-5.1 0-3.5-2.8-4.8-7.5-6.8l-2.6-1.1c-7.5-3.2-12.5-7.2-12.5-15.6 0-7.8 5.9-13.7 15.2-13.7 6.6 0 11.4 2.3 14.8 8.4l-8.1 5.2c-1.8-3.2-3.7-4.5-6.7-4.5-3.1 0-5 1.9-5 4.5 0 3.1 1.9 4.4 6.4 6.4l2.6 1.1c8.8 3.8 13.8 7.6 13.8 16.3 0 9.3-7.3 14.4-17.2 14.4-9.6 0-15.9-4.6-18.9-10.7L71 91.5zm-33.5.9c1.8 3.2 3.5 5.9 7.4 5.9 3.8 0 6.2-1.5 6.2-7.2V50h10.8v41.2c0 11.4-6.7 16.6-16.4 16.6-8.8 0-13.9-4.6-16.5-10.1l8.5-5.3z"
            />
          </svg>
        ),
      },
      {
        name: 'HTML',
        logo: (
          <svg viewBox="0 0 128 128" className="h-7 w-7">
            <path fill="#E44D26" d="M19 11l8 90 37 10 37-10 8-90H19z" />
            <path fill="#F16529" d="M64 19v84l30-8 6-76H64z" />
            <path
              fill="#FFFFFF"
              d="M64 49H46l-1-12h19V26H33l3 34h28V49zm0 30l-14-4-1-10H38l2 19 24 7V79z"
            />
            <path
              fill="#EBEBEB"
              d="M64 49v11h16l-1 15-15 4v12l24-7 3-35H64zm0-23v11h31l1-11H64z"
            />
          </svg>
        ),
      },
      {
        name: 'CSS',
        logo: (
          <svg viewBox="0 0 128 128" className="h-7 w-7">
            <path fill="#1572B6" d="M19 11l8 90 37 10 37-10 8-90H19z" />
            <path fill="#33A9DC" d="M64 19v84l30-8 6-76H64z" />
            <path
              fill="#FFFFFF"
              d="M64 49H35l1 11h28V49zm0-23H33l1 11h30V26zm0 53l-14-4-1-10H38l2 19 24 7V79z"
            />
            <path
              fill="#EBEBEB"
              d="M64 49v11h16l-1 15-15 4v12l24-7 4-47H64V26h32l-1 11H64v12z"
            />
          </svg>
        ),
      },
    ],
  },
];

export function SkillsSection() {
  const [activeSkill, setActiveSkill] = useState<string | null>(null);

  const handleToggle = (name: string) => {
    setActiveSkill((prev) => (prev === name ? null : name));
  };

  return (
    <PageCurtain id="skills" zIndex={30} className="px-6 py-24 md:px-12 lg:px-20">
      <div className="mx-auto max-w-6xl">
        {/* Header */}
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[var(--border)] pb-6">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.24em] text-[var(--text-subtle)]">
              Stack
            </p>
            <h2 className="mt-2 font-display text-[clamp(2.5rem,5.2vw,4.2rem)] leading-none tracking-[0.02em] text-[var(--text)]">
              What I build with.
            </h2>
          </div>
          <span className="text-xs uppercase tracking-[0.2em] text-[var(--text-subtle)]">
            03 / Skills
          </span>
        </div>

        {/* Two-column aligned editorial rows */}
        <div
          className="divide-y divide-[var(--border)]"
          onMouseLeave={() => setActiveSkill(null)}
        >
          {SKILL_GROUPS.map((group) => (
            <div
              key={group.category}
              className={`grid grid-cols-1 gap-6 md:grid-cols-[340px_1fr] md:gap-10 ${
                group.isFocus ? 'py-12 md:py-16' : 'py-8 md:py-10'
              }`}
            >
              {/* Column 1: Fixed-width Category Name (~40px) */}
              <div className="flex flex-col justify-start">
                <h3 className="font-editorial text-[28px] font-semibold leading-[1.1] tracking-tight text-[var(--text)] md:text-[36px]">
                  {group.category}
                </h3>
                {group.isFocus && (
                  <p className="mt-2 font-sans text-[13px] tracking-wide text-[var(--text-subtle)]">
                    Primary focus — ML &amp; applied AI systems
                  </p>
                )}
              </div>

              {/* Column 2: Aligned Skills List (clean, no links) */}
              <ul className="divide-y divide-[var(--border)]/60">
                {group.skills.map((skill) => {
                  const isActive = activeSkill === skill.name;
                  const isDimmed = activeSkill !== null && !isActive;

                  return (
                    <li key={skill.name}>
                      <button
                        type="button"
                        onMouseEnter={() => setActiveSkill(skill.name)}
                        onClick={() => handleToggle(skill.name)}
                        className={`flex w-full items-center gap-4 py-3.5 text-left transition-opacity duration-200 focus:outline-none ${
                          isDimmed ? 'opacity-40' : 'opacity-100'
                        }`}
                      >
                        <span
                          className={`flex h-7 w-7 shrink-0 items-center justify-center transition-all duration-200 ${
                            isActive
                              ? 'scale-110 opacity-100 grayscale-0'
                              : 'opacity-70 grayscale'
                          }`}
                        >
                          {skill.logo}
                        </span>
                        <span
                          className={`font-editorial text-[22px] font-medium leading-none tracking-tight transition-colors duration-200 md:text-[26px] ${
                            isActive
                              ? 'text-[var(--accent)]'
                              : 'text-[var(--text)]'
                          }`}
                        >
                          {skill.name}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </PageCurtain>
  );
}
