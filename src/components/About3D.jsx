import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion } from 'framer-motion';
import { MapPin } from 'lucide-react';
import { useScenePerformance } from '../hooks/useScenePerformance';
import { portfolioData } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

export default function About3D() {
  const sectionRef = useRef(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const { prefersReducedMotion } = useScenePerformance();
  const { about, personal } = portfolioData;

  useEffect(() => {
    if (prefersReducedMotion || !sectionRef.current) return undefined;

    const ctx = gsap.context(() => {
      gsap.from('.about-reveal', {
        y: 22,
        opacity: 0,
        duration: 0.7,
        stagger: 0.09,
        ease: 'power3.out',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 76%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  const handleTiltMove = (e) => {
    if (prefersReducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -y * 10, ry: x * 10 });
  };

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative min-h-screen w-full overflow-hidden bg-[#0a0a0a] py-20 sm:py-28 lg:py-32"
    >
      {/* Vertical Dashed Architectural Guide Rails */}
      <div className="absolute inset-0 pointer-events-none z-0" aria-hidden="true">
        <div className="relative h-full max-w-6xl mx-auto">
          <div className="absolute top-0 bottom-0 w-px border-l border-dashed border-white/[0.07] left-2 sm:left-4" />
          <div className="absolute top-0 bottom-0 w-px border-l border-dashed border-white/[0.07] right-2 sm:right-4" />
          <div className="absolute top-0 bottom-0 w-px border-l border-dashed border-white/[0.07] hidden lg:block left-[calc(50%-2rem)]" />
          <div className="absolute top-0 bottom-0 w-px border-l border-dashed border-white/[0.07] hidden lg:block left-[calc(50%+2rem)]" />
        </div>
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Headline, Anand's 3D-Tilt Portrait Card with Stats Overlay, Bio */}
          <div className="lg:col-span-6 space-y-8">
            <div className="about-reveal">
              <p className="text-[10px] uppercase tracking-[0.35em] text-white/35 mb-4 font-mono">
                About
              </p>
              <h2 className="font-instrument text-3xl sm:text-5xl italic text-white leading-[1.1]">
                The person behind
                <br />
                <span className="not-italic font-medium">the pixels.</span>
              </h2>
            </div>

            {/* Exact thatayush.com About Portrait Frame with 3D Interactive Tilt */}
            <div
              className="about-reveal"
              style={{ perspective: 1000 }}
              onMouseMove={handleTiltMove}
              onMouseLeave={() => setTilt({ rx: 0, ry: 0 })}
            >
              <motion.div
                animate={{ rotateX: tilt.rx, rotateY: tilt.ry }}
                transition={{ type: 'spring', stiffness: 220, damping: 22 }}
                style={{ transformStyle: 'preserve-3d' }}
                className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#0d0d10]"
              >
                <div className="aspect-[5/4] overflow-hidden">
                  <img
                    src={personal.profileImageUrl}
                    alt={personal.name}
                    loading="lazy"
                    className="w-full h-full object-cover object-center transition-transform duration-500 hover:scale-[1.03]"
                  />
                </div>

                {/* Bottom Fade Scrim */}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-transparent" />

                {/* Signature Corner L-Brackets */}
                <svg className="pointer-events-none absolute top-3 left-3 w-6 h-6" viewBox="0 0 32 32">
                  <path d="M 0 16 L 0 0 L 16 0" fill="none" stroke="rgba(255,255,255,0.35)" strokeWidth="1.5" />
                </svg>
                <svg className="pointer-events-none absolute bottom-3 right-3 w-6 h-6" viewBox="0 0 32 32">
                  <path d="M 32 16 L 32 32 L 16 32" fill="none" stroke="rgba(255,255,255,0.35)" strokeWidth="1.5" />
                </svg>

                {/* 3-Column Bottom Stats Bar */}
                <div className="pointer-events-none absolute bottom-0 left-0 right-0 px-6 py-4 flex items-center justify-between">
                  {about.portraitStats.map((stat) => (
                    <div key={stat.label} className="text-center">
                      <div className="text-2xl sm:text-3xl font-semibold text-white leading-none">
                        {stat.value}
                      </div>
                      <div className="text-[9px] uppercase tracking-widest text-white/50 mt-1">
                        {stat.label}
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>

            {/* Bio Paragraphs */}
            <div className="about-reveal space-y-3">
              {about.paragraphs.map((text, idx) => (
                <p key={idx} className="text-base leading-[1.7] text-white/80">
                  {text}
                </p>
              ))}
            </div>
          </div>

          {/* Right Column: Numbered Experience & Education + Focus Pillars */}
          <div className="lg:col-span-6 space-y-10 lg:pt-16">
            <div className="about-reveal">
              <p className="text-[10px] uppercase tracking-[0.3em] text-white/35 mb-5">
                Experience
              </p>
              <div className="divide-y divide-white/[0.07]">
                {about.experienceAndJourney.map((item) => (
                  <div key={item.index} className="flex items-start gap-4 py-4">
                    <span className="text-[11px] text-white/20 font-mono pt-0.5 shrink-0 w-5">
                      {item.index}
                    </span>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-baseline justify-between gap-2">
                        <h4 className="text-sm font-medium text-white/90 truncate">
                          {item.title}
                        </h4>
                        <span className="text-[10px] text-white/35 shrink-0">
                          {item.period}
                        </span>
                      </div>
                      <p className="text-xs text-white/50 mt-0.5">{item.org}</p>
                      <div className="flex items-center gap-1 mt-0.5 text-[10px] text-white/30">
                        <MapPin className="w-2.5 h-2.5" />
                        <span>{item.location}</span>
                      </div>
                      <p className="text-xs leading-relaxed text-white/60 mt-1.5">
                        {item.detail}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="about-reveal">
              <p className="text-[10px] uppercase tracking-[0.3em] text-white/35 mb-5">
                Current Focus
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-x-4 gap-y-4">
                {about.currentFocus.map((focus, idx) => (
                  <div key={focus} className="flex items-center gap-2 text-xs sm:text-sm text-white/70">
                    <span className="text-[10px] font-mono text-white/25">0{idx + 1}</span>
                    <span>{focus}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-px border-t border-dashed border-white/10" />
    </section>
  );
}
