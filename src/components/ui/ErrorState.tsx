import { Button } from "./Button";

interface ErrorStateProps {
  title?: string;
  description?: string;
  onRetry?: () => void;
}

export const ErrorState = ({ title = "Algo salió mal", description, onRetry }: ErrorStateProps) => (
  <div className="rounded-3xl border border-red-500/40 bg-red-500/10 p-10 text-center text-red-100">
    <p className="text-lg font-semibold">{title}</p>
    {description && <p className="mt-2 text-sm text-red-100/80">{description}</p>}
    {onRetry && (
      <Button className="mt-4" variant="danger" onClick={onRetry}>
        Reintentar
      </Button>
    )}
  </div>
);
