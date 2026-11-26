export default function Footer() {
  return (
    <footer className="px-6 py-10">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-ink-muted">
        <span className="font-serif text-base text-ink">
          Amit Barnwal<span className="text-plum">.</span>
        </span>
        <span className="font-mono">© {new Date().getFullYear()} · Built with React &amp; Tailwind</span>
      </div>
    </footer>
  );
}
