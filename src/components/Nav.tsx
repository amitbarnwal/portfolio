import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';

const links = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
];

interface NavProps {
  active: string;
}

export default function Nav({ active }: NavProps) {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-0 w-full z-50 border-b border-white/5 bg-[#0a0a0f]/80 backdrop-blur-lg">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex items-center justify-between h-16">
          <a href="#top" className="flex items-center gap-2 font-semibold text-zinc-100">
            <span className="w-2 h-2 rounded-full bg-indigo-500" />
            Amit Barnwal
          </a>

          <div className="hidden md:flex items-center gap-8">
            {links.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                className={`text-sm transition-colors ${
                  active === link.id ? 'text-indigo-400' : 'text-zinc-400 hover:text-zinc-100'
                }`}
              >
                {link.label}
              </a>
            ))}
          </div>

          <button
            className="md:hidden text-zinc-300"
            onClick={() => setOpen((o) => !o)}
            aria-label="Toggle menu"
          >
            {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="md:hidden border-t border-white/5 bg-[#0a0a0f]/95 px-6 py-4 flex flex-col gap-4">
          {links.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              onClick={() => setOpen(false)}
              className={`text-sm ${active === link.id ? 'text-indigo-400' : 'text-zinc-400'}`}
            >
              {link.label}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
}
