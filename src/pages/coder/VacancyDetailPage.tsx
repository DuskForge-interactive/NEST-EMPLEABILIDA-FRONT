import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getVacancyById, applyToVacancy } from "../../api/vacancies";
import { getMyApplications } from "../../api/applications";
import { Vacancy, Application } from "../../types/api";
import { Loader } from "../../components/ui/Loader";
import { ErrorState } from "../../components/ui/ErrorState";
import { Button } from "../../components/ui/Button";
import { useToast } from "../../components/ui/Toast";
import { useAuth } from "../../auth/AuthContext";

export const VacancyDetailPage = () => {
  const { id } = useParams<{ id: string }>();
  const [vacancy, setVacancy] = useState<Vacancy | null>(null);
  const [applications, setApplications] = useState<Application[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [applying, setApplying] = useState(false);
  const navigate = useNavigate();
  const { showToast } = useToast();
  const { isAuthenticated, role } = useAuth();

  const loadData = async () => {
    if (!id || !isAuthenticated || role !== "CODER") {
      setLoading(false);
      return;
    }
    try {
      setLoading(true);
      setError(null);
      const [vacancyData, applicationsData] = await Promise.all([getVacancyById(id), getMyApplications()]);
      setVacancy(vacancyData);
      setApplications(applicationsData);
    } catch (fetchError: any) {
      setError(fetchError.response?.data?.message || "No pudimos cargar la vacante.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, [id, isAuthenticated, role]);

  const handleApply = async () => {
    if (!id || !isAuthenticated || role !== "CODER") return;
    try {
      setApplying(true);
      const response = await applyToVacancy(id);
      showToast({ type: "success", title: "Postulación enviada", description: response.message || "Revisa tus postulaciones." });
      await loadData();
    } catch (applyError: any) {
      const message = applyError.response?.data?.message || "No pudimos postularte";
      showToast({ type: "error", title: "Error al aplicar", description: message });
    } finally {
      setApplying(false);
    }
  };

  if (loading) {
    return <Loader fullscreen label="Cargando vacante..." />;
  }

  if (error || !vacancy) {
    return <ErrorState title="Vacante no disponible" description={error || "No encontramos esta vacante."} onRetry={loadData} />;
  }

  const applied = applications.some((application) => application.vacancy?.id === vacancy.id);
  const hasQuota =
    vacancy.maxApplicants > 0 ? (vacancy.applicationsCount ? vacancy.applicationsCount < vacancy.maxApplicants : true) : false;

  return (
    <div className="space-y-6 rounded-3xl border border-white/10 bg-white/5 p-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-semibold">{vacancy.title}</h1>
          <p className="text-white/70">{vacancy.company}</p>
        </div>
        <Button variant="ghost" onClick={() => navigate(-1)}>
          Volver
        </Button>
      </div>
      <p className="text-sm text-white/80">{vacancy.description}</p>
      <div className="grid gap-4 sm:grid-cols-2">
        <p>
          <strong>Ubicación:</strong> {vacancy.location}
        </p>
        <p>
          <strong>Modalidad:</strong> {vacancy.mode}
        </p>
        <p>
          <strong>Salario:</strong> {vacancy.salaryRange}
        </p>
        <p>
          <strong>Seniority:</strong> {vacancy.seniority}
        </p>
        <p>
          <strong>Cupo máximo:</strong> {vacancy.maxApplicants}
        </p>
      </div>
      <div>
        <h3 className="text-lg font-semibold">Tecnologías</h3>
        <div className="mt-2 flex flex-wrap gap-2">
          {vacancy.technologies.map((tech) => (
            <span key={tech} className="rounded-full bg-brand-500/10 px-3 py-1 text-xs text-brand-100">
              {tech}
            </span>
          ))}
        </div>
      </div>
      <div>
        <h3 className="text-lg font-semibold">Soft skills</h3>
        <div className="mt-2 flex flex-wrap gap-2">
          {vacancy.softSkills.map((skill) => (
            <span key={skill} className="rounded-full bg-white/10 px-3 py-1 text-xs text-white/70">
              {skill}
            </span>
          ))}
        </div>
      </div>
      <div className="flex gap-3">
        <Button onClick={handleApply} loading={applying} disabled={applied || !hasQuota}>
          {applied ? "Ya postulaste" : hasQuota ? "Aplicar" : "Sin cupo"}
        </Button>
      </div>
    </div>
  );
};
