import {
  Code2,
  Layout,
  Server,
  Database,
  BrainCircuit,
  Wrench,
  Cpu,
  Terminal,
} from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

const ICONS = [Code2, Layout, Server, Database, BrainCircuit, Wrench, Cpu, Terminal];

/**
 * Dual-row infinite marquee matching thatayush.com's exact Work card tags & styling.
 */
function MarqueeCard({ group, iconIdx }) {
  const Icon = ICONS[iconIdx % ICONS.length];

  return (
    <div className="relative flex-shrink-0 w-[230px] sm:w-[270px] lg:w-[295px] p-4 sm:p-5 border-2 border-dashed border-white/40 rounded-xl bg-white/[0.02] hover:border-white/70 transition-colors">
      {/* Corner L-brackets */}
      <svg className="pointer-events-none absolute top-2 left-2 w-3.5 h-3.5" viewBox="0 0 16 16">
        <path d="M 0 8 L 0 0 L 8 0" fill="none" stroke="rgba(255,255,255,0.28)" strokeWidth="1.2" />
      </svg>
      <svg className="pointer-events-none absolute bottom-2 right-2 w-3.5 h-3.5" viewBox="0 0 16 16">
        <path d="M 16 8 L 16 16 L 8 16" fill="none" stroke="rgba(255,255,255,0.28)" strokeWidth="1.2" />
      </svg>

      <div className="flex items-start justify-between mb-3">
        <div className="p-2 rounded-lg border border-white/15 text-white/80">
          <Icon className="w-4 h-4" />
        </div>
        <span className="text-[10px] uppercase tracking-wider text-white/50 px-2.5 py-1 border border-white/15 rounded-full">
          {group.tagline}
        </span>
      </div>

      <h3 className="text-sm sm:text-base font-medium text-white mb-1.5">
        {group.category}
      </h3>
      <p className="text-xs sm:text-sm text-white/50 leading-relaxed mb-3">
        {group.items.join(', ')}.
      </p>

      <div className="hidden sm:flex flex-wrap gap-1.5">
        {group.items.slice(0, 4).map((item) => (
          <span
            key={item}
            className="text-[10px] text-white/60 px-2 py-0.5 border border-white/15 rounded"
          >
            {item}
          </span>
        ))}
      </div>

      <div className="absolute bottom-0 left-5 right-5 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent" />
    </div>
  );
}

export default function Skills3D() {
  const { skills } = portfolioData;
  const rowOne = skills.slice(0, 3);
  const rowTwo = skills.slice(3);

  return (
    <section
      id="skills"
      className="relative w-full overflow-hidden bg-[#0a0a0a] py-20 sm:py-28 lg:py-32"
    >
      {/* Vertical Dashed Rails */}
      <div className="absolute inset-0 pointer-events-none z-0" aria-hidden="true">
        <div className="relative h-full max-w-6xl mx-auto">
          <div className="absolute top-0 bottom-0 w-px border-l border-dashed border-white/[0.07] left-2 sm:left-4" />
          <div className="absolute top-0 bottom-0 w-px border-l border-dashed border-white/[0.07] right-2 sm:right-4" />
        </div>
      </div>

      <div className="relative z-10 text-center mb-12 sm:mb-16 px-5">
        <p className="text-xs uppercase tracking-[0.25em] mb-4 sm:mb-5 text-white/40">
          Work &amp; Skills
        </p>
        <h2 className="font-instrument text-3xl sm:text-5xl md:text-6xl italic text-white">
          The stuff I&apos;ve
          <br />
          <span className="not-italic font-medium">mastered.</span>
        </h2>
      </div>

      {/* Dual-Row Marquee Container matching thatayush.com */}
      <div className="relative z-10 space-y-4 sm:space-y-5 work-marquee-container">
        <div className="overflow-hidden">
          <div className="work-track work-track-right">
            <div className="work-content">
              {rowOne.concat(rowOne).map((group, i) => (
                <MarqueeCard key={`r1a-${i}`} group={group} iconIdx={i} />
              ))}
            </div>
            <div className="work-content" aria-hidden="true">
              {rowOne.concat(rowOne).map((group, i) => (
                <MarqueeCard key={`r1b-${i}`} group={group} iconIdx={i} />
              ))}
            </div>
          </div>
        </div>

        <div className="overflow-hidden">
          <div className="work-track work-track-left">
            <div className="work-content">
              {rowTwo.concat(rowTwo).map((group, i) => (
                <MarqueeCard key={`r2a-${i}`} group={group} iconIdx={i + 3} />
              ))}
            </div>
            <div className="work-content" aria-hidden="true">
              {rowTwo.concat(rowTwo).map((group, i) => (
                <MarqueeCard key={`r2b-${i}`} group={group} iconIdx={i + 3} />
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-px border-t border-dashed border-white/10" />
    </section>
  );
}
