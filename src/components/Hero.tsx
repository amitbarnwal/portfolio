import React from 'react';
import { ArrowDown, Mail } from 'lucide-react';
import Reveal from './Reveal';

const stats: [string, string][] = [
  ['14+', 'Years of Experience'],
  ['20+', 'Projects Delivered'],
  ['15+', 'Engineers Managed'],
];

export default function Hero() {
  return (
    <section id="top" className="relative pt-40 pb-24 px-6 overflow-hidden">
      <div
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            'radial-gradient(600px circle at 20% 20%, rgba(99,102,241,0.15), transparent 60%), radial-gradient(500px circle at 80% 0%, rgba(56,189,248,0.1), transparent 60%)',
        }}
      />
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-5 gap-12 items-center">
        <div className="lg:col-span-3">
          <Reveal>
            <span className="inline-flex items-center gap-2 text-xs font-medium tracking-wide uppercase text-indigo-400 bg-indigo-500/10 border border-indigo-500/20 rounded-full px-3 py-1 mb-6">
              SME 4 — AI/ML & Backend Engineering
            </span>
          </Reveal>
          <Reveal delay={80}>
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-semibold tracking-tight text-zinc-50 mb-6">
              Amit Barnwal
            </h1>
          </Reveal>
          <Reveal delay={160}>
            <p className="text-lg text-zinc-400 leading-relaxed max-w-xl mb-10">
              Technology leader with 14+ years building scalable backend systems and AI/ML pipelines. I
              specialize in <span className="text-zinc-200">Agentic AI</span>,{' '}
              <span className="text-zinc-200">LLMs</span>, <span className="text-zinc-200">RAG</span>, and{' '}
              <span className="text-zinc-200">LangChain</span> — architecting enterprise solutions and leading
              cross-functional engineering teams.
            </p>
          </Reveal>
          <Reveal delay={240}>
            <div className="flex flex-wrap items-center gap-4">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 bg-indigo-500 hover:bg-indigo-400 text-white text-sm font-medium px-6 py-3 rounded-full transition-colors"
              >
                <Mail className="w-4 h-4" /> Get in touch
              </a>
              <a
                href="#experience"
                className="inline-flex items-center gap-2 border border-white/10 hover:border-white/25 text-zinc-300 text-sm font-medium px-6 py-3 rounded-full transition-colors"
              >
                View experience <ArrowDown className="w-4 h-4" />
              </a>
            </div>
          </Reveal>
          <Reveal delay={320}>
            <div className="flex flex-wrap gap-10 mt-16">
              {stats.map(([value, label]) => (
                <div key={label}>
                  <div className="text-3xl font-semibold text-zinc-50">{value}</div>
                  <div className="text-sm text-zinc-500">{label}</div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>

        <Reveal delay={200} className="lg:col-span-2">
          <div className="relative mx-auto w-64 h-64 sm:w-80 sm:h-80">
            <div className="absolute inset-0 rounded-full bg-gradient-to-br from-indigo-500/30 to-sky-400/20 blur-2xl" />
            <div className="relative w-full h-full rounded-full border border-white/10 overflow-hidden">
              <img
                src="https://storage.googleapis.com/bikemela/uploads/profile_images/amit_pic.jpg?auto=format&fit=crop&q=80&w=800"
                alt="Amit Barnwal"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
