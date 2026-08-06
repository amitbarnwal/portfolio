import React from 'react';
import { projects } from '../data';
import Reveal from './Reveal';

const gradients = [
  'from-indigo-500/30 to-sky-400/10',
  'from-emerald-500/30 to-teal-400/10',
  'from-amber-500/30 to-orange-400/10',
];

export default function Projects() {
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
              <div className="group h-full rounded-2xl border border-white/5 bg-white/[0.02] overflow-hidden hover:border-white/10 hover:-translate-y-1 transition-all duration-300">
                <div className={`h-1.5 w-full bg-gradient-to-r ${gradients[i % gradients.length]}`} />
                <div className="p-6">
                  <h3 className="text-lg font-medium text-zinc-50 mb-3">{project.title}</h3>
                  <p className="text-sm text-zinc-400 leading-relaxed mb-5">{project.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span key={tag} className="text-xs text-zinc-400 bg-white/5 rounded-full px-2.5 py-1">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
