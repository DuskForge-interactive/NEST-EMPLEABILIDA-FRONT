import clsx from "clsx";
import { SelectHTMLAttributes } from "react";

interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  error?: string;
}

export const Select = ({ label, error, className, children, ...props }: SelectProps) => (
  <label className="flex flex-col gap-2 text-sm">
    {label && <span className="font-medium text-white">{label}</span>}
    <select
      className={clsx(
        "w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-2 text-sm text-white focus:border-brand-400 focus:outline-none",
        error && "border-red-500",
        className
      )}
      {...props}
    >
      {children}
    </select>
    {error && <span className="text-xs text-red-400">{error}</span>}
  </label>
);
