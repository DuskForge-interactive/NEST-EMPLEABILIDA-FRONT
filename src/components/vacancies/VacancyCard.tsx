import { Vacancy } from "../../types/api";
import { Badge } from "../ui/Badge";
import { Button } from "../ui/Button";

interface VacancyCardProps {
  vacancy: Vacancy;
  onViewDetail?: (vacancyId: string) => void;
  onApply?: (vacancyId: string) => void;
  isApplying?: boolean;
  applied?: boolean;
  hasQuota?: boolean;
}

export const VacancyCard = ({ vacancy, onViewDetail, onApply, isApplying, applied, hasQuota = true }: VacancyCardProps) => (
  <article className="rounded-3xl border border-white/10 bg-white/5 p-6">
    <div className="flex flex-wrap items-center justify-between gap-4">
      <div>
        <h3 className="text-xl font-semibold text-white">{vacancy.title}</h3>
        <p className="text-sm text-white/60">{vacancy.company}</p>
      </div>
      <Badge>{vacancy.seniority}</Badge>
    </div>
    <div className="mt-4 grid gap-3 text-sm text-white/70 sm:grid-cols-2">
      <p>
        <span className="font-semibold text-white">Ubicación:</span> {vacancy.location}
      </p>
      <p>
        <span className="font-semibold text-white">Modalidad:</span> {vacancy.mode}
      </p>
      <p>
        <span className="font-semibold text-white">Salario:</span> {vacancy.salaryRange}
      </p>
      <p>
        <span className="font-semibold text-white">Cupo máximo:</span> {vacancy.maxApplicants}
      </p>
    </div>
    <div className="mt-4 flex flex-wrap gap-2">
      {vacancy.technologies.map((tech) => (
        <span key={tech} className="rounded-full bg-brand-500/10 px-3 py-1 text-xs text-brand-100">
          {tech}
        </span>
      ))}
    </div>
    <div className="mt-6 flex flex-wrap gap-3">
      {onViewDetail && (
        <Button variant="secondary" onClick={() => onViewDetail(vacancy.id)}>
          Ver detalle
        </Button>
      )}
      {onApply && (
        <Button
          onClick={() => onApply(vacancy.id)}
          loading={isApplying}
          disabled={!hasQuota || applied}
          title={!hasQuota ? "Vacante sin cupo" : applied ? "Ya aplicaste" : undefined}
        >
          {applied ? "Ya postulaste" : hasQuota ? "Aplicar" : "Sin cupo"}
        </Button>
      )}
    </div>
  </article>
);
