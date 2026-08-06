import React, { useEffect } from 'react';
import { X } from 'lucide-react';
import type { Project } from '../data';

interface ProjectDetailModalProps {
  project: Project;
  onClose: () => void;
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="mb-8 last:mb-0">
      <h3 className="text-sm font-medium text-indigo-400 uppercase tracking-wide mb-3">{title}</h3>
      {children}
    </div>
  );
}

function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="space-y-2">
      {items.map((item) => (
        <li key={item} className="text-sm text-zinc-400 leading-relaxed flex gap-2">
          <span className="mt-1.5 block w-1 h-1 rounded-full bg-indigo-500 shrink-0" />
          {item}
        </li>
      ))}
    </ul>
  );
}

function Pipeline({ steps }: { steps: string[] }) {
  return (
    <div className="relative pl-6 border-l border-white/10 space-y-3">
      {steps.map((step) => (
        <div key={step} className="relative">
          <span className="absolute -left-[27px] top-1 w-2.5 h-2.5 rounded-full bg-indigo-500 ring-4 ring-[#111218]" />
          <span className="text-sm text-zinc-300">{step}</span>
        </div>
      ))}
    </div>
  );
}

function TagGroup({ items }: { items: string[] }) {
  return (
    <div className="flex flex-wrap gap-2">
      {items.map((item) => (
        <span key={item} className="text-sm text-zinc-300 bg-white/5 border border-white/5 rounded-lg px-3 py-1.5">
          {item}
        </span>
      ))}
    </div>
  );
}

export default function ProjectDetailModal({ project, onClose }: ProjectDetailModalProps) {
  const detail = project.detail;

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [onClose]);

  if (!detail) return null;

  return (
    <div
      className="fixed inset-0 z-[60] flex items-start justify-center overflow-y-auto bg-black/80 backdrop-blur-sm px-4 py-10"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-3xl bg-[#111218] border border-white/10 rounded-2xl p-8 sm:p-10"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          aria-label="Close project details"
          className="absolute top-6 right-6 text-zinc-500 hover:text-zinc-200 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <h2 className="text-2xl sm:text-3xl font-semibold text-zinc-50 mb-2 pr-10">{project.title}</h2>
        <div className="flex flex-wrap gap-2 mb-10">
          {project.tags.map((tag) => (
            <span key={tag} className="text-xs text-zinc-400 bg-white/5 rounded-full px-2.5 py-1">
              {tag}
            </span>
          ))}
        </div>

        <Section title="Overview">
          <p className="text-sm text-zinc-400 leading-relaxed">{detail.overview}</p>
        </Section>

        <Section title="Business Problem">
          <p className="text-sm text-zinc-400 leading-relaxed">{detail.businessProblem}</p>
        </Section>

        <Section title="Solution">
          <p className="text-sm text-zinc-400 leading-relaxed mb-4">{detail.solution}</p>
          <div className="text-xs text-zinc-500 uppercase tracking-wide mb-2">Example questions</div>
          <BulletList items={detail.exampleQuestions} />
        </Section>

        <Section title="Architecture">
          <Pipeline steps={detail.architecture} />
        </Section>

        <Section title="Technology Stack">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {detail.techStack.map((group) => (
              <div key={group.category}>
                <div className="text-xs text-zinc-500 uppercase tracking-wide mb-2">{group.category}</div>
                <TagGroup items={group.items} />
              </div>
            ))}
          </div>
        </Section>

        <Section title="My Responsibilities">
          <BulletList items={detail.responsibilities} />
        </Section>

        <Section title="AI Workflow">
          <Pipeline steps={detail.aiWorkflow} />
        </Section>

        <Section title="Challenges Solved">
          <BulletList items={detail.challenges} />
        </Section>

        <Section title="Key Outcomes">
          <BulletList items={detail.outcomes} />
        </Section>

        <Section title="Skills Demonstrated">
          <TagGroup items={detail.skills} />
        </Section>
      </div>
    </div>
  );
}
