import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Github,
  Layers,
  Sparkles,
  Dumbbell,
  BookOpen,
} from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

const PROJECT_ICONS = {
  'product-review': Layers,
  'gym-membership': Dumbbell,
  'gas-turbine-rag': Sparkles,
  'library-dashboard': BookOpen,
};

function FeaturedProjectCard({ project }) {
  const Icon = PROJECT_ICONS[project.id] || Layers;
  const primaryHref = project.liveUrl || project.githubUrl;

  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.4 }}
      className="group relative flex gap-4 items-start p-5 border-2 border-dashed border-white/35 hover:border-white/60 transition-colors duration-300 bg-[#0a0a0a]"
    >
      {/* Signature Corner L-Brackets */}
      <div className="absolute top-1.5 left-1.5 w-3.5 h-3.5 border-l-2 border-t-2 border-white/25 group-hover:border-white/50 transition-colors duration-300" />
      <div className="absolute bottom-1.5 right-1.5 w-3.5 h-3.5 border-r-2 border-b-2 border-white/25 group-hover:border-white/50 transition-colors duration-300" />

      <div className="shrink-0 p-2.5 border border-white/25 group-hover:border-white/55 transition-colors duration-300 mt-0.5 text-white/80">
        <Icon className="w-4 h-4" />
      </div>

      <div className="flex-1 min-w-0">
        <div className="flex items-start justify-between gap-2 mb-1">
          <div>
            <a
              href={primaryHref}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-white leading-tight text-sm sm:text-base hover:underline underline-offset-4"
            >
              {project.title}
            </a>
            <span className="text-[8px] uppercase tracking-widest text-white/35 mt-0.5 block">
              {project.metric}
            </span>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.title} Live Demo`}
                title="Live Demo"
                className="text-white/45 hover:text-white transition-colors"
              >
                <ArrowUpRight className="w-4 h-4" />
              </a>
            )}
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${project.title} GitHub`}
              title="GitHub Repository"
              className="text-white/45 hover:text-white transition-colors"
            >
              <Github className="w-4 h-4" />
            </a>
          </div>
        </div>

        <p className="text-white/45 group-hover:text-white/65 transition-colors leading-relaxed text-xs sm:text-sm mt-2">
          {project.description}
        </p>

        <div className="flex gap-1.5 mt-3 flex-wrap">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="text-[8px] sm:text-[9px] uppercase tracking-wider text-white/30 border border-white/10 px-1.5 py-0.5"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

export default function Projects3D() {
  const featured = portfolioData.projects.slice(0, 3);
  const shipped = portfolioData.projects.slice(3);

  return (
    <section
      id="projects"
      className="relative w-full overflow-hidden bg-[#0a0a0a] py-20 sm:py-28 lg:py-32"
    >
      {/* Vertical Dashed Rails */}
      <div className="absolute inset-0 pointer-events-none z-0" aria-hidden="true">
        <div className="relative h-full max-w-6xl mx-auto">
          <div className="absolute top-0 bottom-0 w-px border-l border-dashed border-white/[0.07] left-2 sm:left-4" />
          <div className="absolute top-0 bottom-0 w-px border-l border-dashed border-white/[0.07] right-2 sm:right-4" />
        </div>
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-5 sm:px-8">
        <div className="text-center mb-10 sm:mb-16">
          <p className="text-xs uppercase tracking-[0.25em] mb-4 sm:mb-5 text-white/40">
            Projects
          </p>
          <h2 className="font-instrument text-3xl sm:text-5xl md:text-6xl italic text-white">
            Things I&apos;ve
            <br />
            <span className="not-italic font-medium">built.</span>
          </h2>
        </div>

        {/* Featured Group */}
        <div className="mb-10">
          <div className="flex items-center gap-3 mb-4">
            <span className="text-[9px] uppercase tracking-[0.3em] text-white/30">
              Featured
            </span>
            <div className="flex-1 h-px bg-white/[0.07]" />
            <span className="text-[9px] text-white/20">{featured.length}</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            {featured.map((project) => (
              <FeaturedProjectCard key={project.id} project={project} />
            ))}
          </div>
        </div>

        {/* Shipped Group */}
        <div>
          <div className="flex items-center gap-3 mb-4">
            <span className="text-[9px] uppercase tracking-[0.3em] text-white/30">
              Shipped
            </span>
            <div className="flex-1 h-px bg-white/[0.07]" />
            <span className="text-[9px] text-white/20">{shipped.length}</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {shipped.map((project) => {
              const Icon = PROJECT_ICONS[project.id] || BookOpen;
              return (
                <a
                  key={project.id}
                  href={project.liveUrl || project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative flex gap-3.5 items-start p-4 border-2 border-dashed border-white/20 hover:border-white/45 transition-colors duration-300"
                >
                  <div className="shrink-0 p-2 border border-white/12 group-hover:border-white/30 transition-colors duration-300 mt-0.5 text-white/70">
                    <Icon className="w-4 h-4" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2 mb-1">
                      <h4 className="font-medium text-white leading-tight text-xs sm:text-sm">
                        {project.title}
                      </h4>
                      <ArrowUpRight className="w-3.5 h-3.5 text-white/35 group-hover:text-white transition-colors shrink-0" />
                    </div>
                    <p className="text-white/40 group-hover:text-white/60 transition-colors leading-relaxed text-[11px] sm:text-xs">
                      {project.description}
                    </p>
                    <div className="flex gap-1.5 mt-2 flex-wrap">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="text-[8px] uppercase tracking-wider text-white/25 border border-white/10 px-1.5 py-0.5"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </a>
              );
            })}
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-px border-t border-dashed border-white/10" />
    </section>
  );
}
