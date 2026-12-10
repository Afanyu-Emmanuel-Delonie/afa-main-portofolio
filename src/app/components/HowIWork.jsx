import { MessageSquare, Lightbulb, Code2, Rocket, ArrowRight } from 'lucide-react';
import Reveal from './Reveal.jsx';
import { useLang } from '../../context/LanguageContext.jsx';
import { t } from '../../data/translations.js';

const icons = [MessageSquare, Lightbulb, Code2, Rocket];

export default function HowIWork() {
  const { lang } = useLang();
  const tx = t[lang].howIWork;

  return (
    <section id="process" className="bg-zinc-950 border-t border-zinc-800">
      <div className="max-container padding-container section-padding">
        <Reveal className="text-center mb-16">
          <h2 className="section-title mb-3">{tx.title} <span className="text-brand">{tx.titleSpan}</span></h2>
          <p className="section-subtitle">{tx.sub}</p>
        </Reveal>

        <div className="relative">
          {/* connecting line */}
          <div className="hidden md:block absolute top-[2.5rem] left-[calc(12.5%+2.5rem)] right-[calc(12.5%+2.5rem)] h-px bg-zinc-800" />

          <div className="grid grid-cols-1 md:grid-cols-4 gap-10 md:gap-6">
            {tx.steps.map(({ step, title, desc }, i) => {
              const Icon = icons[i];
              return (
                <Reveal key={step} delay={i * 100} className="flex flex-col items-center text-center">
                  {/* node */}
                  <div className="relative z-10 w-20 h-20 rounded-full bg-zinc-900 border border-zinc-800 flex flex-col items-center justify-center mb-6 group-hover:border-brand">
                    <Icon className="w-6 h-6 text-brand mb-1" />
                    <span className="text-xs font-bold text-zinc-500" style={{ fontFamily: 'var(--font-heading)' }}>{step}</span>
                  </div>
                  <h3 className="heading-sm text-white mb-2">{title}</h3>
                  <p className="body-sm text-zinc-400">{desc}</p>
                </Reveal>
              );
            })}
          </div>
        </div>

        <Reveal className="text-center mt-16">
          <a href="#contact" className="btn-primary justify-center">
            Start a Project <ArrowRight className="w-4 h-4" />
          </a>
        </Reveal>
      </div>
    </section>
  );
}