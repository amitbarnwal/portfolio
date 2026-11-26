import React from 'react';
import { Calendar, MapPin } from 'lucide-react';
import { experience } from '../data';
import Reveal from './Reveal';

export default function Experience() {
  return (
    <section id="experience" className="py-24 px-6 border-t border-white/5 bg-white/[0.015]">
      <div className="max-w-4xl mx-auto">
        <Reveal>
          <h2 className="text-3xl font-semibold text-zinc-50 mb-2">Experience</h2>
          <p className="text-zinc-500 mb-16">15+ years across AI/ML, backend, and e-commerce platforms.</p>
        </Reveal>
        <div className="relative pl-8 border-l border-white/10 space-y-14">
          {experience.map((entry, i) => (
            <Reveal key={entry.company} delay={i * 60} className="relative">
              <span className="absolute -left-[35px] top-1.5 w-3 h-3 rounded-full bg-indigo-500 ring-4 ring-[#0a0a0f]" />
              <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 mb-3">
                <h3 className="text-lg font-medium text-zinc-50">{entry.role}</h3>
                <div className="flex items-center gap-1 text-xs text-zinc-500 shrink-0">
                  <Calendar className="w-3.5 h-3.5" /> {entry.period}
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-zinc-400 mb-4">
                <span className="text-indigo-400 font-medium">{entry.company}</span>
                <span className="flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5" /> {entry.location}
                </span>
              </div>
              <ul className="space-y-2 mb-4">
                {entry.highlights.map((point) => (
                  <li key={point} className="text-sm text-zinc-400 leading-relaxed flex gap-2">
                    <span className="mt-1.5 block w-1 h-1 rounded-full bg-indigo-500 shrink-0" />
                    {point}
                  </li>
                ))}
              </ul>
              <div className="flex flex-wrap gap-2">
                {entry.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-xs text-zinc-400 bg-white/5 border border-white/5 rounded-full px-2.5 py-1"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
