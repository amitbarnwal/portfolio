import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { projects, type Project } from '../data';
import Reveal from './Reveal';
import ProjectDetailModal from './ProjectDetailModal';

const gradients = [
  'from-indigo-500/30 to-sky-400/10',
  'from-emerald-500/30 to-teal-400/10',
  'from-amber-500/30 to-orange-400/10',
];

export default function Projects() {
  const [selected, setSelected] = useState<Project | null>(null);

  return (
    <section id="projects" className="py-24 px-6 border-t border-white/5">
      <div className="max-w-6xl mx-auto">
        <Reveal>
          <h2 className="text-3xl font-semibold text-zinc-50 mb-2">Projects</h2>
          <p className="text-zinc-500 mb-12">A few things I've shipped recently.</p>
        </Reveal>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {projects.map((project, i) => (
            <Reveal key={project.title} delay={i * 80}>
              <div className="group flex h-full flex-col rounded-2xl border border-white/5 bg-white/[0.02] overflow-hidden hover:border-white/10 hover:-translate-y-1 transition-all duration-300">
                <div className={`h-1.5 w-full bg-gradient-to-r ${gradients[i % gradients.length]}`} />
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="text-lg font-medium text-zinc-50 mb-3">{project.title}</h3>
                  <p className="text-sm text-zinc-400 leading-relaxed mb-5">{project.description}</p>
                  <div className="flex flex-wrap gap-2 mb-5">
                    {project.tags.map((tag) => (
                      <span key={tag} className="text-xs text-zinc-400 bg-white/5 rounded-full px-2.5 py-1">
                        {tag}
                      </span>
                    ))}
                  </div>
                  {project.detail && (
                    <button
                      onClick={() => setSelected(project)}
                      className="mt-auto inline-flex items-center gap-1.5 text-sm text-indigo-400 hover:text-indigo-300 transition-colors self-start"
                    >
                      View details <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>

      {selected && <ProjectDetailModal project={selected} onClose={() => setSelected(null)} />}
    </section>
  );
}
