import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { portfolioData } from '../data/portfolioData';
import { useScenePerformance } from '../hooks/useScenePerformance';

gsap.registerPlugin(ScrollTrigger);

export default function Journey3D() {
  const sectionRef = useRef(null);
  const lineRef = useRef(null);
  const [activeYear, setActiveYear] = useState('2026');
  const { prefersReducedMotion } = useScenePerformance();

  useEffect(() => {
    if (prefersReducedMotion || !sectionRef.current) return undefined;

    const ctx = gsap.context(() => {
      if (lineRef.current) {
        gsap.fromTo(
          lineRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: 'none',
            transformOrigin: 'top center',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 70%',
              end: 'bottom 70%',
              scrub: 0.6,
            },
          }
        );
      }

      gsap.from('.journey-step', {
        x: -18,
        opacity: 0,
        duration: 0.65,
        stagger: 0.14,
        ease: 'power3.out',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 74%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  return (
    <section
      id="journey"
      ref={sectionRef}
      className="relative w-full overflow-hidden bg-[#0a0a0a] py-20 sm:py-28 lg:py-32"
    >
      <div className="absolute inset-0 pointer-events-none z-0" aria-hidden="true">
        <div className="relative h-full max-w-6xl mx-auto">
          <div className="absolute top-0 bottom-0 w-px border-l border-dashed border-white/[0.07] left-2 sm:left-4" />
          <div className="absolute top-0 bottom-0 w-px border-l border-dashed border-white/[0.07] right-2 sm:right-4" />
        </div>
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-5 sm:px-8">
        <div className="text-center mb-14">
          <p className="text-xs uppercase tracking-[0.25em] mb-4 text-white/40 font-mono">
            Timeline
          </p>
          <h2 className="font-instrument text-3xl sm:text-5xl md:text-6xl italic text-white">
            The path{' '}
            <span className="not-italic font-medium">forward.</span>
          </h2>
        </div>

        <div className="relative pl-8 sm:pl-12 space-y-6">
          <div className="absolute left-3 sm:left-4 top-2 bottom-2 w-px border-l border-dashed border-white/15" />
          <div
            ref={lineRef}
            className="absolute left-3 sm:left-4 top-2 bottom-2 w-px bg-white/70"
          />

          {portfolioData.journey.map((item) => {
            const isSelected = activeYear === item.year;
            return (
              <div
                key={item.year}
                onClick={() => setActiveYear(item.year)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setActiveYear(item.year);
                  }
                }}
                role="button"
                tabIndex={0}
                className="journey-step relative group cursor-pointer"
              >
                <span
                  className={`absolute -left-8 sm:-left-12 top-6 flex h-6 w-6 sm:h-8 sm:w-8 items-center justify-center border border-dashed transition-colors ${
                    isSelected
                      ? 'border-white bg-white text-black'
                      : 'border-white/30 bg-[#0a0a0a] text-white/40 group-hover:border-white/60'
                  }`}
                >
                  <span className="text-[9px] font-mono font-semibold">
                    {item.year.slice(-2)}
                  </span>
                </span>

                <div
                  className={`p-6 border-2 border-dashed transition-colors ${
                    isSelected
                      ? 'border-white/60 bg-white/[0.03]'
                      : 'border-white/20 hover:border-white/45'
                  }`}
                >
                  <span className="font-mono text-xs uppercase tracking-[0.25em] text-white/40">
                    {item.year}
                  </span>
                  <h3 className="mt-1.5 text-base sm:text-lg font-medium text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-xs sm:text-sm text-white/55 leading-relaxed">
                    {item.detail}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-px border-t border-dashed border-white/10" />
    </section>
  );
}
