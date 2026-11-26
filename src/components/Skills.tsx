import { skillCategories } from '../data';
import Reveal from './Reveal';
import SectionHeader from './SectionHeader';

export default function Skills() {
  return (
    <section id="skills" className="py-28 px-6 border-t border-line bg-surface">
      <div className="max-w-6xl mx-auto">
        <SectionHeader index="04" label="Toolkit" title="What I reach for." />
        <div className="mt-16 border-t border-line">
          {skillCategories.map((category, i) => (
            <Reveal key={category.title} delay={i * 40}>
              <div className="grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-10 py-7 border-b border-line">
                <div className="md:col-span-3 font-serif text-xl text-ink">{category.title}</div>
                <div className="md:col-span-9 flex flex-wrap gap-x-2 gap-y-2">
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className="text-[15px] text-ink-soft border border-line bg-paper rounded-full px-3.5 py-1.5 hover:border-plum hover:text-plum transition-colors"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
