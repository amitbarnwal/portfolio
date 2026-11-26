import { ArrowUpRight, Linkedin, Mail, MapPin, Phone } from 'lucide-react';
import Reveal from './Reveal';

export default function Contact() {
  return (
    <section id="contact" className="px-4 sm:px-6 py-6">
      <div className="max-w-6xl mx-auto rounded-[2rem] bg-ink text-paper px-8 py-20 sm:px-16 sm:py-28 relative overflow-hidden">
        <div
          className="pointer-events-none absolute -right-40 -top-40 h-[28rem] w-[28rem] rounded-full opacity-40"
          style={{ background: 'radial-gradient(circle, #8C3D66 0%, transparent 65%)' }}
        />
        <Reveal>
          <div className="eyebrow !text-paper/50 mb-8">05 — Contact</div>
          <h2 className="font-serif serif-tight font-light tracking-tight text-5xl sm:text-7xl leading-[1] max-w-3xl">
            Let's build something <em className="italic text-[#D9A7C2]">worth shipping.</em>
          </h2>
          <p className="mt-8 text-paper/65 max-w-xl leading-relaxed text-lg">
            Have an AI/ML initiative, a cloud architecture challenge, or a platform that needs to scale? I help
            teams take LLM, RAG, and MLOps ideas from prototype to production.
          </p>
        </Reveal>

        <Reveal delay={120}>
          <a
            href="mailto:amit.barnwal09@gmail.com?subject=Hello%20Amit"
            className="mt-12 group inline-flex items-center gap-3 bg-paper text-ink rounded-full pl-6 pr-2 py-2 hover:bg-[#D9A7C2] transition-colors"
          >
            <Mail className="w-4 h-4" />
            <span className="text-sm sm:text-base">amit.barnwal09@gmail.com</span>
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-ink text-paper">
              <ArrowUpRight className="w-4 h-4 transition-transform group-hover:rotate-45" />
            </span>
          </a>

          <div className="mt-14 pt-8 border-t border-paper/15 flex flex-wrap gap-x-10 gap-y-4 text-sm text-paper/65">
            <a href="tel:+917428076427" className="flex items-center gap-2 hover:text-paper transition-colors">
              <Phone className="w-4 h-4" /> +91 7428076427
            </a>
            <span className="flex items-center gap-2">
              <MapPin className="w-4 h-4" /> New Delhi, India
            </span>
            <a
              href="https://www.linkedin.com/in/amitbarnwal/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 hover:text-paper transition-colors"
            >
              <Linkedin className="w-4 h-4" /> LinkedIn
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
