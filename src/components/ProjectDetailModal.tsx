import { useEffect, type ReactNode } from 'react';
import { X } from 'lucide-react';
import type { Project } from '../data';

interface ProjectDetailModalProps {
  project: Project;
  onClose: () => void;
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="py-7 border-t border-line first:border-t-0 first:pt-0">
      <h3 className="eyebrow !text-plum mb-4">{title}</h3>
      {children}
    </div>
  );
}

function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="space-y-2">
      {items.map((item) => (
        <li key={item} className="text-[15px] text-ink-soft leading-relaxed flex gap-3">
          <span className="mt-[0.7em] h-px w-3 shrink-0 bg-plum/60" />
          {item}
        </li>
      ))}
    </ul>
  );
}

function Pipeline({ steps }: { steps: string[] }) {
  return (
    <div className="relative pl-6 border-l border-line space-y-3">
      {steps.map((step) => (
        <div key={step} className="relative">
          <span className="absolute -left-[27px] top-1 w-2.5 h-2.5 rounded-full bg-plum ring-4 ring-surface" />
          <span className="text-[15px] text-ink">{step}</span>
        </div>
      ))}
    </div>
  );
}

function TagGroup({ items }: { items: string[] }) {
  return (
    <div className="flex flex-wrap gap-2">
      {items.map((item) => (
        <span key={item} className="text-sm text-ink-soft bg-paper border border-line rounded-full px-3 py-1">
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
      className="fixed inset-0 z-[60] flex items-start justify-center overflow-y-auto bg-ink/50 backdrop-blur-sm px-4 py-10"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-3xl bg-surface border border-line rounded-3xl p-8 sm:p-12 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          aria-label="Close project details"
          className="absolute top-6 right-6 flex h-10 w-10 items-center justify-center rounded-full border border-line text-ink-soft hover:bg-ink hover:text-paper transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <h2 className="font-serif font-light tracking-tight text-3xl sm:text-4xl text-ink mb-4 pr-12">{project.title}</h2>
        <div className="flex flex-wrap gap-2 mb-10 pb-2">
          {project.tags.map((tag) => (
            <span key={tag} className="chip">
              {tag}
            </span>
          ))}
        </div>

        <Section title="Overview">
          <p className="text-[15px] text-ink-soft leading-relaxed">{detail.overview}</p>
        </Section>

        <Section title="Business Problem">
          <p className="text-[15px] text-ink-soft leading-relaxed">{detail.businessProblem}</p>
        </Section>

        <Section title="Solution">
          <p className="text-[15px] text-ink-soft leading-relaxed mb-4">{detail.solution}</p>
          <div className="eyebrow mb-3">Example questions</div>
          <BulletList items={detail.exampleQuestions} />
        </Section>

        <Section title="Architecture">
          <Pipeline steps={detail.architecture} />
        </Section>

        <Section title="Technology Stack">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {detail.techStack.map((group) => (
              <div key={group.category}>
                <div className="eyebrow mb-3">{group.category}</div>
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
