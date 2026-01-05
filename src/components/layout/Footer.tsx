export const Footer = () => (
  <footer className="border-t border-white/10 bg-slate-950/80">
    <div className="mx-auto flex w-full max-w-6xl flex-col items-center justify-between gap-3 px-4 py-6 text-xs text-white/50 sm:flex-row">
      <p>© {new Date().getFullYear()} Empleabilidad. Construido con React + NestJS.</p>
      <p>API base: http://localhost:3000</p>
    </div>
  </footer>
);
