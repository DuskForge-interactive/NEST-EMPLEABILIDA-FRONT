import { useCallback, useEffect, useMemo, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { Vacancy } from "../../types/api";
import { getVacancies, applyToVacancy } from "../../api/vacancies";
import { getMyApplications } from "../../api/applications";
import { VacancyCard } from "../../components/vacancies/VacancyCard";
import { VacancyFilters, VacancyFiltersValues } from "../../components/vacancies/VacancyFilters";
import { Loader } from "../../components/ui/Loader";
import { EmptyState } from "../../components/ui/EmptyState";
import { ErrorState } from "../../components/ui/ErrorState";
import { useToast } from "../../components/ui/Toast";
import { Skeleton } from "../../components/ui/Skeleton";
import { Application } from "../../types/api";
import { useAuth } from "../../auth/AuthContext";

export const VacanciesPage = () => {
  const [vacancies, setVacancies] = useState<Vacancy[]>([]);
  const [applications, setApplications] = useState<Application[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [applyingId, setApplyingId] = useState<string | null>(null);
  const [searchParams, setSearchParams] = useSearchParams();
  const { showToast } = useToast();
  const navigate = useNavigate();
  const { isAuthenticated, role } = useAuth();

  const filters: VacancyFiltersValues = useMemo(
    () => ({
      technology: searchParams.get("technology") || "",
      seniority: searchParams.get("seniority") || "Todos"
    }),
    [searchParams]
  );

  const fetchData = useCallback(async () => {
    if (!isAuthenticated || role !== "CODER") {
      setLoading(false);
      return;
    }
    try {
      setLoading(true);
      setError(null);
      const [vacanciesData, applicationsData] = await Promise.all([getVacancies(filters), getMyApplications()]);
      setVacancies(vacanciesData);
      setApplications(applicationsData);
    } catch (fetchError: any) {
      setError(fetchError.response?.data?.message || "No pudimos cargar las vacantes.");
    } finally {
      setLoading(false);
    }
  }, [filters, isAuthenticated, role]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const handleFilterApply = (values: VacancyFiltersValues) => {
    const params: Record<string, string> = {};
    if (values.technology) params.technology = values.technology;
    if (values.seniority && values.seniority !== "Todos") params.seniority = values.seniority;
    setSearchParams(params);
  };

  const handleFilterReset = () => {
    setSearchParams({});
  };

  const appliedVacancyIds = useMemo(() => new Set(applications.map((application) => application.vacancy?.id)), [applications]);

  const handleApply = async (vacancyId: string) => {
    try {
      setApplyingId(vacancyId);
      const response = await applyToVacancy(vacancyId);
      showToast({ type: "success", title: "Postulación enviada", description: response.message || "Te postulaste a la vacante." });
      await fetchData();
    } catch (applyError: any) {
      const message = applyError.response?.data?.message || "Vacante sin cupo";
      showToast({ type: "error", title: "No pudimos postularte", description: message });
    } finally {
      setApplyingId(null);
    }
  };

  if (loading) {
    return (
      <div className="space-y-6">
        <header>
          <h1 className="text-3xl font-semibold">Vacantes</h1>
          <p className="text-sm text-white/70">Explora y aplica según tu stack.</p>
        </header>
        <VacancyFilters values={filters} onApply={handleFilterApply} onReset={handleFilterReset} />
        <div className="grid gap-4 sm:grid-cols-2">
          {Array.from({ length: 4 }).map((_, index) => (
            <Skeleton key={index} className="h-64 rounded-3xl" />
          ))}
        </div>
      </div>
    );
  }

  if (error) {
    return <ErrorState title="Error al cargar vacantes" description={error} onRetry={fetchData} />;
  }

  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-3xl font-semibold">Vacantes</h1>
        <p className="text-sm text-white/70">Filtra por tecnologías y seniority para encontrar tu próximo reto.</p>
      </header>

      <VacancyFilters values={filters} onApply={handleFilterApply} onReset={handleFilterReset} />

      {vacancies.length === 0 ? (
        <EmptyState title="No encontramos vacantes" description="Ajusta tus filtros o vuelve más tarde." actionLabel="Quitar filtros" onAction={handleFilterReset} />
      ) : (
        <div className="grid gap-4">
          {vacancies.map((vacancy) => {
            const hasQuota =
              vacancy.maxApplicants > 0
                ? vacancy.applicationsCount
                  ? vacancy.applicationsCount < vacancy.maxApplicants
                  : true
                : false;
            return (
              <VacancyCard
                key={vacancy.id}
                vacancy={vacancy}
                onViewDetail={() => navigate(`/vacancies/${vacancy.id}`)}
                onApply={handleApply}
                applied={appliedVacancyIds.has(vacancy.id)}
                isApplying={applyingId === vacancy.id}
                hasQuota={hasQuota}
              />
            );
          })}
        </div>
      )}
    </div>
  );
};
