import { education } from '../data';
import Reveal from './Reveal';
import SectionHeader from './SectionHeader';

export default function About() {
  return (
    <section id="about" className="py-28 px-6 border-t border-line">
      <div className="max-w-6xl mx-auto">
        <SectionHeader
          index="01"
          label="About"
          title={
            <>
              Fifteen years of shipping software — <em className="italic text-plum">now mostly AI.</em>
            </>
          }
        />
        <div className="mt-16 grid grid-cols-1 lg:grid-cols-12 gap-14">
          <Reveal className="lg:col-span-7">
            <div className="space-y-5 text-ink-soft text-[17px] leading-relaxed">
              <p>
                I started building e-commerce platforms in 2010, spent a decade at MakeMyTrip &amp; Goibibo
                growing from SDE to Engineering Manager, and led technology as VP at MESKY. Since then I've
                architected AI systems for Globant clients (Suntory Global Spirits, bp), Pfizer, and
                Logic20/20 (Berkshire Hathaway Energy).
              </p>
              <p>
                Today my focus is <span className="text-ink">Agentic AI, LLMs, RAG, and MLOps</span> — layered on a
                deep backend foundation in Python, Django, Flask, and FastAPI. I've taken models to production on
                AWS, Azure, and GCP, and I design the microservices and CI/CD around them so they stay in
                production.
              </p>
              <p>Outside of work, I mentor engineers and keep up with what's new in NLP and generative AI.</p>
            </div>
          </Reveal>

          <Reveal delay={100} className="lg:col-span-5">
            <div className="eyebrow mb-6">Education</div>
            <div className="divide-y divide-line border-y border-line">
              {education.map((entry) => (
                <div key={entry.degree} className="py-5">
                  <div className="font-serif text-lg text-ink leading-snug">{entry.degree}</div>
                  <div className="mt-1 text-sm text-ink-muted">
                    {entry.school} <span className="mx-1.5">·</span>
                    <span className="font-mono text-xs">{entry.period}</span>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
