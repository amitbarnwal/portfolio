import { experience } from '../data';
import Reveal from './Reveal';
import SectionHeader from './SectionHeader';

export default function Experience() {
  return (
    <section id="experience" className="py-28 px-6 border-t border-line bg-surface">
      <div className="max-w-6xl mx-auto">
        <SectionHeader
          index="02"
          label="Experience"
          title="Where I've built things."
          intro="15+ years across AI/ML, backend platforms, and e-commerce — from IC to engineering leadership."
        />
        <div className="mt-16 border-t border-line">
          {experience.map((entry, i) => (
            <Reveal key={entry.company + entry.period} delay={Math.min(i, 3) * 60}>
              <article className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-10 py-10 border-b border-line group">
                <div className="md:col-span-3">
                  <div className="font-mono text-xs text-plum">{entry.period}</div>
                  <div className="mt-2 text-xs text-ink-muted leading-relaxed">{entry.location}</div>
                </div>
                <div className="md:col-span-9">
                  <h3 className="font-serif text-2xl sm:text-[1.75rem] text-ink leading-tight">{entry.role}</h3>
                  <div className="mt-1.5 text-ink-soft">{entry.company}</div>
                  <ul className="mt-6 space-y-3">
                    {entry.highlights.map((point) => {
                      const m = point.match(/^([^:]{2,40}):\s(.*)$/);
                      return (
                        <li key={point} className="flex gap-4 text-[15px] text-ink-soft leading-relaxed">
                          <span className="mt-[0.7em] h-px w-4 shrink-0 bg-plum/60" />
                          <span>
                            {m ? (
                              <>
                                <span className="text-ink font-medium">{m[1]}:</span> {m[2]}
                              </>
                            ) : (
                              point
                            )}
                          </span>
                        </li>
                      );
                    })}
                  </ul>
                  <div className="mt-6 flex flex-wrap gap-2">
                    {entry.tags.map((tag) => (
                      <span key={tag} className="chip">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
