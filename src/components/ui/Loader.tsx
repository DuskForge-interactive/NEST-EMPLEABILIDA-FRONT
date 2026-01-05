interface LoaderProps {
  label?: string;
  fullscreen?: boolean;
}

export const Loader = ({ label = "Cargando...", fullscreen }: LoaderProps) => {
  const content = (
    <div className="flex flex-col items-center gap-3 text-center">
      <div className="h-10 w-10 animate-spin rounded-full border-4 border-white/20 border-t-brand-400" />
      <p className="text-sm text-white/70">{label}</p>
    </div>
  );

  if (fullscreen) {
    return (
      <div className="flex min-h-[300px] items-center justify-center rounded-3xl border border-white/10 bg-slate-900/50">
        {content}
      </div>
    );
  }

  return content;
};
