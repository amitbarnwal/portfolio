import { useState } from 'react';
import { Menu, X } from 'lucide-react';

const links = [
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Work' },
  { id: 'skills', label: 'Toolkit' },
];

export default function Nav({ active }: { active: string }) {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-0 w-full z-50 bg-paper/85 backdrop-blur-md border-b border-line/70">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex items-center justify-between h-16">
          <a href="#top" className="font-serif text-xl tracking-tight text-ink">
            Amit Barnwal<span className="text-plum">.</span>
          </a>

          <div className="hidden md:flex items-center gap-9">
            {links.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                className={`text-sm transition-colors relative py-1 ${
                  active === link.id ? 'text-ink' : 'text-ink-muted hover:text-ink'
                }`}
              >
                {link.label}
                <span
                  className={`absolute left-0 -bottom-0.5 h-px bg-plum transition-all duration-300 ${
                    active === link.id ? 'w-full' : 'w-0'
                  }`}
                />
              </a>
            ))}
            <a
              href="#contact"
              className="text-sm bg-ink text-paper rounded-full px-5 py-2 hover:bg-plum transition-colors"
            >
              Get in touch
            </a>
          </div>

          <button className="md:hidden text-ink" onClick={() => setOpen((o) => !o)} aria-label="Toggle menu">
            {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="md:hidden border-t border-line bg-paper px-6 py-5 flex flex-col gap-4">
          {[...links, { id: 'contact', label: 'Contact' }].map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              onClick={() => setOpen(false)}
              className={`font-serif text-2xl ${active === link.id ? 'text-plum' : 'text-ink'}`}
            >
              {link.label}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
}
