import { portfolioData } from '../data/portfolioData';

export default function Footer() {
  const { personal } = portfolioData;
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-dashed border-white/10 bg-[#0a0a0a] px-5 sm:px-8 pt-8 pb-24">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-white/35 font-mono">
        <span>© {year} {personal.name}</span>
        <span>{personal.location} · {personal.institution}</span>
      </div>
    </footer>
  );
}
