import { lazy } from 'react';
import { motion } from 'framer-motion';
import { Github, ArrowUpRight } from 'lucide-react';
import ViewportCanvas from './three/ViewportCanvas';
import { portfolioData } from '../data/portfolioData';

const OpenSourceWaveScene = lazy(() =>
  import('./three/OpenSourceWaveScene')
);

function OpenSourceMobileBackdrop() {
  return <div className="absolute inset-0 bg-[#0a0a0a]" />;
}

export default function OpenSource3D() {
  const { openSource, links } = portfolioData;

  return (
    <section
      id="open-source"
      className="relative w-full overflow-hidden bg-[#0a0a0a] py-20 sm:py-28 lg:py-32"
    >
      {/* Monochrome 3D Contribution Matrix Wave Background */}
      <div className="absolute inset-0 z-0 opacity-50">
        <ViewportCanvas
          camera={{ position: [0, 3.2, 6.4], fov: 44 }}
          disableOnMobile
          fallback={<OpenSourceMobileBackdrop />}
        >
          <OpenSourceWaveScene />
        </ViewportCanvas>
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-b from-[#0a0a0a] via-[#0a0a0a]/65 to-[#0a0a0a]"
      />

      {/* Vertical Dashed Rails */}
      <div className="absolute inset-0 pointer-events-none z-[2]" aria-hidden="true">
        <div className="relative h-full max-w-6xl mx-auto">
          <div className="absolute top-0 bottom-0 w-px border-l border-dashed border-white/[0.07] left-2 sm:left-4" />
          <div className="absolute top-0 bottom-0 w-px border-l border-dashed border-white/[0.07] right-2 sm:right-4" />
        </div>
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14">
          <div className="max-w-2xl">
            <p className="text-xs uppercase tracking-[0.25em] mb-4 text-white/40 font-mono">
              Open Source
            </p>
            <h2 className="font-instrument text-3xl sm:text-5xl md:text-6xl italic text-white leading-[1.08]">
              Code. Contribute.
              <br />
              <span className="not-italic font-medium">Collaborate.</span>
            </h2>
            <p className="mt-4 text-sm sm:text-base text-white/65 leading-relaxed">
              {openSource.description}
            </p>
          </div>

          <a
            href={links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 self-start lg:self-auto px-7 py-3.5 text-sm font-medium text-white border-2 border-dashed border-white/45 hover:border-white/85 hover:bg-white/5 transition-colors shrink-0"
          >
            <Github className="w-4 h-4" />
            <span>Explore GitHub</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>

        {/* Dashed Contribution Pillars */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {openSource.pillars.map((item, idx) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              className="group relative p-5 border border-dashed border-white/25 hover:border-white/55 bg-[#0a0a0a]/80 backdrop-blur-sm transition-colors"
            >
              <div className="flex items-center gap-2.5 mb-2">
                <span className="text-[11px] font-mono text-white/30">
                  {item.index}
                </span>
                <h3 className="text-sm sm:text-base font-medium text-white">
                  {item.title}
                </h3>
              </div>
              <p className="text-xs sm:text-sm text-white/55 leading-relaxed">
                {item.detail}
              </p>
            </motion.div>
          ))}
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-px border-t border-dashed border-white/10" />
    </section>
  );
}
