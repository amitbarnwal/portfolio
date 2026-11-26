import { ArrowDown, ArrowUpRight } from 'lucide-react';
import Reveal from './Reveal';
import { experience } from '../data';

const stats: [string, string][] = [
  ['15+', 'Years engineering'],
  ['20+', 'Projects delivered'],
  ['15+', 'Engineers managed'],
];

export default function Hero() {
  const current = experience[0];

  return (
    <section id="top" className="relative pt-32 sm:pt-40 pb-20 px-6">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-10 items-end">
        <div className="lg:col-span-7">
          <Reveal>
            <div className="flex items-center gap-3 mb-10">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full rounded-full bg-plum/50 animate-ping" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-plum" />
              </span>
              <span className="eyebrow">Open to staff &amp; architect roles · New Delhi / Remote</span>
            </div>
          </Reveal>
          <Reveal delay={80}>
            <h1 className="font-serif serif-tight font-light tracking-tight text-ink text-[3.25rem] leading-[0.98] sm:text-7xl lg:text-[5.5rem]">
              I build AI systems
              <br />
              that <em className="italic text-plum font-normal">actually ship.</em>
            </h1>
          </Reveal>
          <Reveal delay={160}>
            <p className="mt-8 text-lg text-ink-soft leading-relaxed max-w-xl">
              Staff Software Engineer &amp; Architect with 15+ years across backend platforms and AI/ML —
              from agentic LLM workflows and RAG to computer-vision MLOps on Azure Databricks.
            </p>
          </Reveal>
          <Reveal delay={240}>
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 bg-ink text-paper text-sm px-6 py-3 rounded-full hover:bg-plum transition-colors"
              >
                See selected work <ArrowUpRight className="w-4 h-4" />
              </a>
              <a
                href="#experience"
                className="inline-flex items-center gap-2 text-sm text-ink border-b border-ink/30 hover:border-plum hover:text-plum pb-0.5 transition-colors"
              >
                Experience <ArrowDown className="w-3.5 h-3.5" />
              </a>
            </div>
          </Reveal>
        </div>

        <Reveal delay={200} className="lg:col-span-5">
          <figure className="relative max-w-sm mx-auto lg:ml-auto">
            <div className="absolute -inset-3 border border-line rounded-[2rem] -rotate-2" />
            <div className="relative overflow-hidden rounded-[1.75rem] bg-surface aspect-[4/5]">
              <img src="/profile.jpg" alt="Amit Barnwal" className="w-full h-full object-cover object-top" />
            </div>
            <figcaption className="absolute -bottom-5 -left-4 sm:-left-8 bg-surface border border-line rounded-2xl px-4 py-3 shadow-[0_12px_30px_-12px_rgba(28,26,23,0.25)]">
              <div className="eyebrow mb-1">Currently</div>
              <div className="text-sm text-ink">
                {current.role} · <span className="text-plum">{current.company.split(' · ')[0].replace(', Inc.', '')}</span>
              </div>
            </figcaption>
          </figure>
        </Reveal>
      </div>

      <Reveal delay={320}>
        <div className="max-w-6xl mx-auto mt-24 grid grid-cols-3 border-t border-line">
          {stats.map(([value, label], i) => (
            <div key={label} className={`pt-6 ${i > 0 ? 'pl-6 border-l border-line' : ''}`}>
              <div className="font-serif text-4xl sm:text-5xl font-light text-ink">{value}</div>
              <div className="eyebrow mt-2">{label}</div>
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
