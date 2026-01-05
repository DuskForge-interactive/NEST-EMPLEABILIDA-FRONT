import clsx from "clsx";

interface BadgeProps {
  children: React.ReactNode;
  variant?: "default" | "success" | "warning" | "outline";
  className?: string;
}

const variants: Record<NonNullable<BadgeProps["variant"]>, string> = {
  default: "bg-brand-500/20 text-brand-100 border-brand-500/60",
  success: "bg-green-500/20 text-green-100 border-green-500/60",
  warning: "bg-yellow-500/20 text-yellow-100 border-yellow-500/50",
  outline: "bg-transparent text-white border-white/40"
};

export const Badge = ({ children, variant = "default", className }: BadgeProps) => (
  <span className={clsx("rounded-full border px-3 py-0.5 text-xs font-semibold uppercase tracking-widest", variants[variant], className)}>
    {children}
  </span>
);
