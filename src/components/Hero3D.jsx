import { lazy, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { FileText, Github, Linkedin, Code2 } from 'lucide-react';
import ViewportCanvas from './three/ViewportCanvas';
import { useScenePerformance } from '../hooks/useScenePerformance';
import { portfolioData } from '../data/portfolioData';

const HeroScene = lazy(() => import('./three/HeroScene'));

export default function Hero3D() {
  const containerRef = useRef(null);
  const bgRef = useRef(null);
  const { isMobile, prefersReducedMotion } = useScenePerformance();
  const { personal, links } = portfolioData;

  useEffect(() => {
    if (prefersReducedMotion || !containerRef.current) return undefined;

    const ctx = gsap.context(() => {
      gsap.from('.hero-reveal', {
        y: 22,
        opacity: 0,
        duration: 0.85,
        stagger: 0.1,
        ease: 'power3.out',
        clearProps: 'transform',
      });
    }, containerRef);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  const handlePointerMove = (e) => {
    if (prefersReducedMotion || isMobile || !bgRef.current) return;
    const x = (e.clientX / window.innerWidth - 0.5) * -18;
    const y = (e.clientY / window.innerHeight - 0.5) * -14;
    bgRef.current.style.transform = `translate3d(${x}px, ${y}px, 0) scale(1.06)`;
  };

  return (
    <section
      id="home"
      ref={containerRef}
      onMouseMove={handlePointerMove}
      className="relative min-h-screen flex items-center justify-center w-full overflow-hidden bg-[#0b0b0d]"
    >
      {/* Exact thatayush.com-style Atmospheric Grainy Background */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <div
          ref={bgRef}
          className="absolute inset-0 w-full h-[115%] bg-cover bg-center bg-no-repeat bg-[#0b0b0d] transform-gpu transition-transform duration-300 ease-out"
          style={{
            backgroundImage: 'url(/hero-bg.webp)',
            backgroundPosition: 'center 35%',
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/25 via-transparent to-black/65" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/30 via-transparent to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 h-48 bg-gradient-to-b from-transparent via-[#0a0a0a]/75 to-[#0a0a0a]" />
      </div>

      {/* Subtle Transparent 3D Wireframe + Dust Layer */}
      <div className="pointer-events-none absolute inset-0 z-[1]">
        <ViewportCanvas
          alwaysMounted
          camera={{ position: [0, 0, 5.2], fov: 45 }}
          glProps={{ alpha: true }}
        >
          <HeroScene isMobile={isMobile} />
        </ViewportCanvas>
      </div>

      {/* Film Grain Overlay */}
      <div className="noise-overlay absolute inset-0 z-[2] opacity-[0.04] pointer-events-none mix-blend-overlay" />

      {/* Architectural Crosshair Dashed Rails & Corner Brackets */}
      <div className="absolute inset-0 z-[3] overflow-hidden pointer-events-none" aria-hidden="true">
        <div className="hidden sm:block absolute top-0 bottom-0 left-[15%] w-px border-l border-dashed border-white/20" />
        <div className="hidden sm:block absolute top-0 bottom-0 left-1/2 -translate-x-px w-px border-l border-dashed border-white/15" />
        <div className="hidden sm:block absolute top-0 bottom-0 right-[15%] w-px border-l border-dashed border-white/20" />
        <div className="hidden sm:block absolute left-0 right-0 top-[20%] h-px border-t border-dashed border-white/15" />
        <div className="hidden sm:block absolute left-0 right-0 bottom-[20%] h-px border-t border-dashed border-white/15" />
        <div className="hidden sm:block absolute left-[15%] right-[15%] top-[20%] bottom-[20%]">
          <div className="absolute top-0 left-0 w-24 h-24 border-t border-l border-white/45" />
          <div className="absolute bottom-0 right-0 w-24 h-24 border-b border-r border-white/45" />
        </div>
      </div>

      {/* Mobile Content */}
      <div className="sm:hidden relative z-10 w-full px-6 flex flex-col justify-center min-h-screen pb-32 pt-24">
        <h1 className="hero-reveal font-instrument text-[3.1rem] leading-[1.02] tracking-tight text-white mb-6">
          Anand
          <br />
          <em className="not-italic font-medium">Yadav.</em>
          <br />
          <span className="italic opacity-80 text-[2.2rem]">Creative Dev.</span>
        </h1>
        <div className="hero-reveal w-12 h-px bg-white/30 mb-6" />
        <p className="hero-reveal text-[1.05rem] text-white/75 leading-[1.65] mb-10 max-w-[310px]">
          {personal.heroDescription}
        </p>
        <div className="hero-reveal flex items-center gap-2.5 flex-wrap">
          <a
            href="#contact"
            className="px-5 py-2.5 text-sm font-medium tracking-wide text-white border-2 border-dashed border-white/50 hover:border-white/80 hover:bg-white/5 transition-colors duration-300 whitespace-nowrap"
          >
            Get in touch
          </a>
          <a
            href={personal.resumeUrl}
            download={personal.resumeFileName}
            aria-label="Resume"
            className="p-3 border-2 border-dashed border-white/25 text-white/65 hover:text-white hover:border-white/50 transition-colors"
          >
            <FileText className="w-4 h-4" />
          </a>
          <a
            href={links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="p-3 border-2 border-dashed border-white/25 text-white/65 hover:text-white hover:border-white/50 transition-colors"
          >
            <Linkedin className="w-4 h-4" />
          </a>
          <a
            href={links.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="p-3 border-2 border-dashed border-white/25 text-white/65 hover:text-white hover:border-white/50 transition-colors"
          >
            <Github className="w-4 h-4" />
          </a>
        </div>
      </div>

      {/* Desktop Centered Content (matching thatayush.com) */}
      <div className="hidden sm:block relative z-10 w-full max-w-4xl mx-auto px-6 sm:px-8">
        <div className="flex flex-col items-center text-center space-y-6 md:space-y-8">
          <div className="hero-reveal">
            <h1 className="font-instrument text-6xl md:text-7xl lg:text-8xl font-normal italic leading-[1.05] tracking-tight text-white drop-shadow-2xl">
              Anand{' '}
              <span className="not-italic font-medium">Yadav.</span>
            </h1>
          </div>

          <div className="hero-reveal w-24 h-px bg-gradient-to-r from-transparent via-white/50 to-transparent" />

          <div className="hero-reveal space-y-3 max-w-2xl">
            <p className="text-[1.65rem] md:text-3xl font-light tracking-tight text-white">
              Building digital experiences.
            </p>
            <p className="text-base md:text-xl font-normal leading-relaxed text-white/90">
              {personal.roleLine}.
              <br />
              <span className="text-white/70">{personal.heroDescription}</span>
            </p>
          </div>

          <div className="hero-reveal flex flex-col sm:flex-row items-center gap-4 pt-3">
            <a
              href="#contact"
              className="px-10 py-4 text-lg font-medium tracking-tight transition-colors duration-300 text-white border-2 border-dashed border-white/45 hover:border-white/75 hover:bg-white/5"
            >
              Get in touch
            </a>
            <a
              href="#projects"
              className="px-8 py-4 text-lg font-medium tracking-tight transition-colors duration-300 text-white/75 border-2 border-dashed border-white/20 hover:text-white hover:border-white/55 hover:bg-white/5"
            >
              Explore My Work
            </a>
          </div>
        </div>
      </div>

      {/* Bottom-Left Social Pill Stack */}
      <div className="absolute bottom-10 left-6 sm:left-10 z-20 hidden md:flex flex-col gap-3">
        <a
          href={personal.resumeUrl}
          download={personal.resumeFileName}
          className="flex items-center gap-2 px-4 py-2.5 rounded-full transition-colors duration-300 text-white/70 hover:text-white hover:bg-white/10 border border-white/10 hover:border-white/20"
        >
          <FileText className="w-4 h-4" />
          <span className="text-sm font-medium tracking-tight">Resume</span>
        </a>
        <a
          href={links.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 px-4 py-2.5 rounded-full transition-colors duration-300 text-white/70 hover:text-white hover:bg-white/10 border border-white/10 hover:border-white/20"
        >
          <Linkedin className="w-4 h-4" />
          <span className="text-sm font-medium tracking-tight">LinkedIn</span>
        </a>
        <a
          href={links.github}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 px-4 py-2.5 rounded-full transition-colors duration-300 text-white/70 hover:text-white hover:bg-white/10 border border-white/10 hover:border-white/20"
        >
          <Github className="w-4 h-4" />
          <span className="text-sm font-medium tracking-tight">GitHub</span>
        </a>
        <a
          href={links.leetcode}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 px-4 py-2.5 rounded-full transition-colors duration-300 text-white/70 hover:text-white hover:bg-white/10 border border-white/10 hover:border-white/20"
        >
          <Code2 className="w-4 h-4" />
          <span className="text-sm font-medium tracking-tight">LeetCode</span>
        </a>
      </div>

      {/* Bottom-Right Vertical Scroll Arrow */}
      <a
        href="#about"
        aria-label="Scroll to About"
        className="absolute bottom-10 right-6 sm:right-10 z-20 hidden md:flex flex-col items-center gap-2 text-white/50 hover:text-white transition-colors"
      >
        <span className="text-xs uppercase tracking-[0.2em] font-medium">
          Scroll
        </span>
        <svg
          width="9"
          height="40"
          viewBox="0 0 9 40"
          fill="none"
          stroke="currentColor"
          strokeWidth="1"
          aria-hidden="true"
        >
          <path d="M4.5 0V39M1 35.5 4.5 39 8 35.5" />
        </svg>
      </a>

      <div className="absolute bottom-0 left-0 right-0 h-px border-t border-dashed border-white/10 z-20" />
    </section>
  );
}
