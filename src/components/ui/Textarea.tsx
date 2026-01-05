import clsx from "clsx";
import { TextareaHTMLAttributes } from "react";

interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
}

export const Textarea = ({ label, error, className, ...props }: TextareaProps) => (
  <label className="flex flex-col gap-2 text-sm">
    {label && <span className="font-medium text-white">{label}</span>}
    <textarea
      className={clsx(
        "w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-2 text-sm text-white placeholder:text-white/40 focus:border-brand-400 focus:outline-none",
        error && "border-red-500",
        className
      )}
      {...props}
    />
    {error && <span className="text-xs text-red-400">{error}</span>}
  </label>
);
