import { Button } from "./Button";

interface EmptyStateProps {
  title: string;
  description?: string;
  actionLabel?: string;
  onAction?: () => void;
}

export const EmptyState = ({ title, description, actionLabel, onAction }: EmptyStateProps) => (
  <div className="rounded-3xl border border-white/10 bg-white/5 p-10 text-center">
    <p className="text-lg font-semibold text-white">{title}</p>
    {description && <p className="mt-2 text-sm text-white/60">{description}</p>}
    {actionLabel && onAction && (
      <Button className="mt-4" variant="secondary" onClick={onAction}>
        {actionLabel}
      </Button>
    )}
  </div>
);
