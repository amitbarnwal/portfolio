import React from 'react';
import { Github, Linkedin, Mail, MapPin, Phone } from 'lucide-react';
import Reveal from './Reveal';

export default function Contact() {
  return (
    <section id="contact" className="py-28 px-6 border-t border-white/5">
      <div className="max-w-3xl mx-auto text-center">
        <Reveal>
          <h2 className="text-3xl sm:text-4xl font-semibold text-zinc-50 mb-4">Let's work together</h2>
          <p className="text-zinc-400 mb-10 max-w-xl mx-auto">
            Available for consulting in AI/ML implementation, cloud architecture, and full-stack development.
          </p>
        </Reveal>

        <Reveal delay={100}>
          <a
            href="mailto:amit.barnwal09@gmail.com"
            className="inline-flex items-center gap-2 bg-indigo-500 hover:bg-indigo-400 text-white text-sm font-medium px-8 py-3.5 rounded-full transition-colors mb-12"
          >
            <Mail className="w-4 h-4" /> amit.barnwal09@gmail.com
          </a>
        </Reveal>

        <Reveal delay={160}>
          <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-zinc-500 mb-10">
            <span className="flex items-center gap-2">
              <Phone className="w-4 h-4" /> +91 7428076427
            </span>
            <span className="flex items-center gap-2">
              <MapPin className="w-4 h-4" /> New Delhi, India
            </span>
          </div>
          <div className="flex items-center justify-center gap-4">
            <a
              href="https://www.linkedin.com/in/amitbarnwal"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-full border border-white/10 text-zinc-400 hover:text-indigo-400 hover:border-indigo-500/40 transition-colors"
            >
              <Linkedin className="w-5 h-5" />
            </a>
            <a
              href="#"
              className="p-3 rounded-full border border-white/10 text-zinc-400 hover:text-indigo-400 hover:border-indigo-500/40 transition-colors"
            >
              <Github className="w-5 h-5" />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
