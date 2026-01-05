import { useEffect, useMemo, useState } from "react";
import { Input } from "../ui/Input";
import { Select } from "../ui/Select";
import { Button } from "../ui/Button";

export interface VacancyFiltersValues {
  technology: string;
  seniority: string;
}

interface VacancyFiltersProps {
  values: VacancyFiltersValues;
  onApply: (values: VacancyFiltersValues) => void;
  onReset: () => void;
}

const seniorityOptions = ["Todos", "Junior", "Mid", "Senior"];

export const VacancyFilters = ({ values, onApply, onReset }: VacancyFiltersProps) => {
  const [localValues, setLocalValues] = useState<VacancyFiltersValues>(values);

  useEffect(() => {
    setLocalValues(values);
  }, [values]);

  const activeFilters = useMemo(() => {
    const chips: string[] = [];
    if (localValues.technology) chips.push(`Tech: ${localValues.technology}`);
    if (localValues.seniority && localValues.seniority !== "Todos") chips.push(`Seniority: ${localValues.seniority}`);
    return chips;
  }, [localValues]);

  const handleApply = () => {
    onApply(localValues);
  };

  return (
    <section className="rounded-3xl border border-white/10 bg-white/5 p-6">
      <div className="flex flex-col gap-4 sm:flex-row">
        <Input
          label="Tecnologías"
          placeholder="NestJS,PostgreSQL"
          value={localValues.technology}
          onChange={(event) => setLocalValues((prev) => ({ ...prev, technology: event.target.value }))}
        />
        <Select
          label="Seniority"
          value={localValues.seniority}
          onChange={(event) => setLocalValues((prev) => ({ ...prev, seniority: event.target.value }))}
        >
          {seniorityOptions.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </Select>
      </div>
      <div className="mt-4 flex flex-wrap items-center gap-3">
        <Button onClick={handleApply}>Aplicar filtros</Button>
        <Button variant="ghost" onClick={onReset}>
          Limpiar
        </Button>
        <div className="flex flex-wrap gap-2">
          {activeFilters.map((chip) => (
            <span key={chip} className="rounded-full bg-brand-500/10 px-3 py-1 text-xs text-brand-100">
              {chip}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};
