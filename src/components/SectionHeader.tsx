import Reveal from './Reveal';
import type { ReactNode } from 'react';

interface SectionHeaderProps {
  index: string;
  label: string;
  title: ReactNode;
  intro?: string;
}

export default function SectionHeader({ index, label, title, intro }: SectionHeaderProps) {
  return (
    <Reveal>
      <div className="flex items-center gap-4 mb-8">
        <span className="eyebrow text-plum">{index}</span>
        <span className="h-px w-10 bg-line" />
        <span className="eyebrow">{label}</span>
      </div>
      <h2 className="font-serif serif-tight text-4xl sm:text-5xl font-light tracking-tight leading-[1.05] text-ink max-w-4xl">
        {title}
      </h2>
      {intro && <p className="mt-5 text-ink-soft max-w-xl leading-relaxed">{intro}</p>}
    </Reveal>
  );
}
