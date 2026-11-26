import React from 'react';
import { GraduationCap } from 'lucide-react';
import { education } from '../data';
import Reveal from './Reveal';

export default function About() {
  return (
    <section id="about" className="py-24 px-6 border-t border-white/5 bg-white/[0.015]">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16">
        <Reveal>
          <h2 className="text-3xl font-semibold text-zinc-50 mb-6">About</h2>
          <div className="space-y-5 text-zinc-400 leading-relaxed">
            <p>
              I'm a technology leader with 15+ years of experience building scalable backend systems and AI/ML
              pipelines. I've worked across Logic20/20 (Berkshire Hathaway Energy), Pfizer, Globant (Suntory Global Spirits, bp), MESKY, MakeMyTrip, and Goibibo —
              architecting enterprise solutions and leading cross-functional engineering teams.
            </p>
            <p>
              My focus today is Agentic AI, LLMs, RAG-based systems, and LangChain, layered on a deep backend
              foundation in Python, Django, Flask, and FastAPI. I've shipped AI/ML models to production on AWS,
              Azure, and GCP, and design microservices architectures and CI/CD pipelines built to scale.
            </p>
            <p>
              Outside of work, I enjoy mentoring engineers and keeping up with developments in NLP and generative
              AI.
            </p>
          </div>
        </Reveal>

        <Reveal delay={100}>
          <h3 className="text-sm font-medium text-indigo-400 uppercase tracking-wide mb-6 flex items-center gap-2">
            <GraduationCap className="w-4 h-4" /> Education
          </h3>
          <div className="space-y-6">
            {education.map((entry) => (
              <div key={entry.degree} className="border-l border-white/10 pl-5">
                <div className="text-zinc-100 font-medium">{entry.degree}</div>
                <div className="text-sm text-zinc-500 mt-1">
                  {entry.school} · {entry.period}
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
