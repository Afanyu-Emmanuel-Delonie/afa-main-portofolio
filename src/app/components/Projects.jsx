import { Link } from '../../next-router-compat.jsx';
import { ArrowRight } from 'lucide-react';
import { projects } from '../../data/projects.js';
import Reveal from './Reveal.jsx';
import { useLang } from '../../context/LanguageContext.jsx';
import { t } from '../../data/translations.js';

export default function Projects() {
  const { lang } = useLang();
  const tx = t[lang].projects;

  return (
    <section id="projects" className="bg-[#18181B] border-t border-zinc-800">
      <div className="max-container padding-container section-padding">
        <Reveal className="text-center mb-16">
          <h2 className="section-title mb-3">{tx.title}<br /><span className="text-brand">{tx.titleSpan}</span></h2>
          <p className="section-subtitle">{tx.sub}</p>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {projects.map((project, i) => {
            const { id, title, category, banner, color } = project;
            return (
              <Reveal key={id} delay={i * 100}>
                <div className={`flex flex-col overflow-hidden rounded-2xl border border-zinc-800 hover:border-[#F59E0B]/50 transition-colors duration-300 ${!banner ? `bg-gradient-to-br ${color}` : ''}`}>
                  <div className="relative overflow-hidden h-64">
                    {banner
                      ? <img src={banner} alt={`${title} preview`} className="w-full h-full object-cover" />
                      : <span className="absolute inset-0 flex items-center justify-center text-4xl font-bold text-white/10">{title}</span>
                    }
                    <span className="absolute top-3 right-3 label-xs text-brand border border-[#F59E0B]/30 px-2 py-1 rounded-full bg-[#18181B]/60">
                      {category}
                    </span>
                  </div>
                  <div className="bg-zinc-900 p-4 flex flex-col gap-3">
                    <p className="body-sm text-zinc-400 line-clamp-2">{project.desc}</p>
                    <Link to={`/projects/${id}`} className="inline-flex items-center gap-1 text-xs font-semibold text-brand hover:underline underline-offset-2">
                     View Project <ArrowRight className="w-3 h-3" />
                    </Link>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>

        <Reveal className="text-center mt-12">
          <p className="section-subtitle mb-6">{tx.likeWhat}</p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <a href="#contact" className="btn-primary justify-center">
              {tx.startProject} <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}