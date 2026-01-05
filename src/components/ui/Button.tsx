import clsx from "clsx";
import { ButtonHTMLAttributes } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost" | "danger";
  loading?: boolean;
}

const variantClasses: Record<NonNullable<ButtonProps["variant"]>, string> = {
  primary: "bg-brand-500 text-white hover:bg-brand-400",
  secondary: "bg-white/10 text-white hover:bg-white/20",
  ghost: "bg-transparent text-white hover:bg-white/10",
  danger: "bg-red-500 text-white hover:bg-red-400"
};

export const Button = ({ variant = "primary", loading, disabled, className, children, ...props }: ButtonProps) => (
  <button
    className={clsx(
      "inline-flex items-center justify-center rounded-full px-4 py-2 text-sm font-semibold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-400 disabled:cursor-not-allowed disabled:opacity-60",
      variantClasses[variant],
      className
    )}
    disabled={disabled || loading}
    {...props}
  >
    {loading && <span className="mr-2 h-4 w-4 animate-spin rounded-full border-2 border-white/50 border-t-white" />}
    {children}
  </button>
);
