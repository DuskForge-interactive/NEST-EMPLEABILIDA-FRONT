import { useState } from "react";

interface TagInputProps {
  label?: string;
  placeholder?: string;
  value: string[];
  onChange: (value: string[]) => void;
  error?: string;
}

export const TagInput = ({ label, placeholder, value, onChange, error }: TagInputProps) => {
  const [inputValue, setInputValue] = useState("");

  const addTag = (tag: string) => {
    const trimmed = tag.trim();
    if (!trimmed) return;
    if (value.includes(trimmed)) return;
    onChange([...value, trimmed]);
    setInputValue("");
  };

  const removeTag = (tag: string) => {
    onChange(value.filter((item) => item !== tag));
  };

  return (
    <div className="flex flex-col gap-2 text-sm">
      {label && <span className="font-medium text-white">{label}</span>}
      <div className="rounded-2xl border border-white/10 bg-white/5 px-3 py-2">
        <div className="flex flex-wrap gap-2">
          {value.map((tag) => (
            <span key={tag} className="inline-flex items-center gap-2 rounded-full bg-brand-500/10 px-3 py-1 text-xs font-medium text-brand-100">
              {tag}
              <button type="button" onClick={() => removeTag(tag)} className="text-white/70 hover:text-white">
                ×
              </button>
            </span>
          ))}
          <input
            value={inputValue}
            onChange={(event) => setInputValue(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Enter" || event.key === ",") {
                event.preventDefault();
                addTag(inputValue);
              }
              if (event.key === "Backspace" && inputValue === "" && value.length > 0) {
                removeTag(value[value.length - 1]);
              }
            }}
            placeholder={placeholder}
            className="flex-1 bg-transparent text-xs text-white placeholder:text-white/40 focus:outline-none"
          />
        </div>
      </div>
      {error && <span className="text-xs text-red-400">{error}</span>}
    </div>
  );
};
