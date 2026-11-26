import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { projects, type Project } from '../data';
import Reveal from './Reveal';
import SectionHeader from './SectionHeader';
import ProjectDetailModal from './ProjectDetailModal';

export default function Projects() {
  const [selected, setSelected] = useState<Project | null>(null);

  return (
    <section id="projects" className="py-28 px-6 border-t border-line">
      <div className="max-w-6xl mx-auto">
        <SectionHeader
          index="03"
          label="Selected work"
          title={
            <>
              Systems I've designed <em className="italic text-plum">and shipped.</em>
            </>
          }
        />
        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-6">
          {projects.map((project, i) => {
            const clickable = Boolean(project.detail);
            const featured = i === 0;
            const lastOdd = i === projects.length - 1 && (projects.length - 1) % 2 === 1;
            return (
              <Reveal key={project.title} delay={(i % 2) * 80} className={featured || lastOdd ? 'md:col-span-2' : ''}>
                <div
                  role={clickable ? 'button' : undefined}
                  tabIndex={clickable ? 0 : undefined}
                  onClick={clickable ? () => setSelected(project) : undefined}
                  onKeyDown={clickable ? (e) => e.key === 'Enter' && setSelected(project) : undefined}
                  className={`group relative flex h-full flex-col rounded-3xl border p-8 sm:p-10 transition-all duration-300 ${
                    featured ? 'bg-ink text-paper border-ink' : 'bg-surface border-line hover:border-ink/25'
                  } ${clickable ? 'cursor-pointer hover:-translate-y-1' : ''}`}
                >
                  <div className="flex items-start justify-between gap-6">
                    <span className={`font-mono text-xs ${featured ? 'text-paper/50' : 'text-ink-muted'}`}>
                      {String(i + 1).padStart(2, '0')}
                      {featured && <span className="ml-3 text-[#D9A7C2]">Featured case study</span>}
                    </span>
                    {clickable && (
                      <span
                        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full border transition-colors ${
                          featured
                            ? 'border-paper/20 group-hover:bg-paper group-hover:text-ink'
                            : 'border-line group-hover:bg-ink group-hover:text-paper'
                        }`}
                      >
                        <ArrowUpRight className="w-4 h-4" />
                      </span>
                    )}
                  </div>
                  <h3
                    className={`mt-8 font-serif tracking-tight leading-tight ${
                      featured ? 'text-3xl sm:text-4xl font-light max-w-2xl' : 'text-2xl text-ink'
                    }`}
                  >
                    {project.title}
                  </h3>
                  <p
                    className={`mt-4 leading-relaxed ${
                      featured ? 'text-paper/70 max-w-2xl' : 'text-[15px] text-ink-soft'
                    }`}
                  >
                    {project.description}
                  </p>
                  {project.link && (
                    <a
                      href={project.link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="mt-6 self-start inline-flex items-center gap-2 bg-ink text-paper text-sm rounded-full px-5 py-2.5 hover:bg-plum transition-colors"
                    >
                      {project.link.label} <ArrowUpRight className="w-4 h-4" />
                    </a>
                  )}
                  <div className="mt-auto pt-8 flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className={
                          featured
                            ? 'font-mono text-[11px] text-paper/70 border border-paper/20 rounded-full px-2.5 py-1'
                            : 'chip'
                        }
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>

      {selected && <ProjectDetailModal project={selected} onClose={() => setSelected(null)} />}
    </section>
  );
}
