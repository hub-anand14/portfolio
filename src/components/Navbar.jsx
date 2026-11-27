import { useEffect, useState } from 'react';
import {
  Home,
  User,
  Cpu,
  Code2,
  GitBranch,
  Mail,
  FileText,
} from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

const NAV_ITEMS = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'about', label: 'About', icon: User },
  { id: 'skills', label: 'Skills', icon: Cpu },
  { id: 'projects', label: 'Projects', icon: Code2 },
  { id: 'open-source', label: 'Open Source', icon: GitBranch },
  { id: 'contact', label: 'Contact', icon: Mail },
];

/**
 * Floating bottom dashed architectural dock + top scroll progress hairline
 * matching thatayush.com's navigation signature.
 */
export default function Navbar() {
  const [activeId, setActiveId] = useState('home');
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement;
      const maxScroll = doc.scrollHeight - window.innerHeight;
      setScrollProgress(maxScroll > 0 ? window.scrollY / maxScroll : 0);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      { rootMargin: '-38% 0px -52% 0px', threshold: 0.01 }
    );

    NAV_ITEMS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      {/* Top Scroll Progress Hairline */}
      <div
        aria-hidden="true"
        className="fixed top-0 left-0 right-0 h-[2px] z-[999] origin-left pointer-events-none"
        style={{
          background:
            'linear-gradient(90deg, rgba(255,255,255,0.35), rgba(255,255,255,0.75), rgba(255,255,255,0.35))',
          transform: `scaleX(${scrollProgress})`,
        }}
      />

      {/* Bottom Floating Dashed Dock */}
      <nav
        aria-label="Primary Navigation"
        className="fixed bottom-4 sm:bottom-6 left-1/2 -translate-x-1/2 z-50 px-3 sm:px-0"
      >
        <div
          className="flex items-center gap-0.5 sm:gap-1.5 px-2 sm:px-3.5 py-2 sm:py-2.5 border-2 border-dashed border-white/45 hover:border-white/70 bg-[#0a0a0a]/75 transition-colors max-w-[94vw]"
          style={{
            backdropFilter: 'blur(12px)',
            WebkitBackdropFilter: 'blur(12px)',
          }}
        >
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activeId === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollToSection(item.id)}
                aria-label={item.label}
                title={item.label}
                className={`group relative p-2 sm:p-2.5 transition-colors duration-200 cursor-pointer ${
                  isActive ? 'text-white' : 'text-white/55 hover:text-white'
                }`}
              >
                {isActive && (
                  <span className="absolute inset-0 border-2 border-dashed border-white/70 bg-white/10" />
                )}
                <Icon className="w-4 h-4 sm:w-[18px] sm:h-[18px] relative z-10" />
              </button>
            );
          })}

          <div className="w-px h-5 bg-white/20 mx-1" />

          <a
            href={portfolioData.personal.resumeUrl}
            download={portfolioData.personal.resumeFileName}
            aria-label="Download Resume"
            title="Download Resume"
            className="p-2 sm:p-2.5 text-white/55 hover:text-white transition-colors duration-200 flex items-center justify-center"
          >
            <FileText className="w-4 h-4 sm:w-[18px] sm:h-[18px]" />
          </a>
        </div>
      </nav>
    </>
  );
}
