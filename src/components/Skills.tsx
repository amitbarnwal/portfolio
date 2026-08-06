import React from 'react';
import { skillCategories } from '../data';
import Reveal from './Reveal';

export default function Skills() {
  return (
    <section id="skills" className="py-24 px-6 border-t border-white/5">
      <div className="max-w-6xl mx-auto">
        <Reveal>
          <h2 className="text-3xl font-semibold text-zinc-50 mb-2">Skills</h2>
          <p className="text-zinc-500 mb-12">Technologies I work with day to day.</p>
        </Reveal>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, i) => (
            <Reveal key={category.title} delay={i * 60}>
              <div className="h-full rounded-2xl border border-white/5 bg-white/[0.02] p-6 hover:border-white/10 transition-colors">
                <h3 className="text-sm font-medium text-indigo-400 uppercase tracking-wide mb-4">
                  {category.title}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className="text-sm text-zinc-300 bg-white/5 border border-white/5 rounded-lg px-3 py-1.5"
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
