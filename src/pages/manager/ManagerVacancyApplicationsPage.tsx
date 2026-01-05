import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Vacancy, Application } from "../../types/api";
import { getVacancyById } from "../../api/vacancies";
import { getVacancyApplications } from "../../api/applications";
import { Loader } from "../../components/ui/Loader";
import { ErrorState } from "../../components/ui/ErrorState";
import { EmptyState } from "../../components/ui/EmptyState";
import { Button } from "../../components/ui/Button";

export const ManagerVacancyApplicationsPage = () => {
  const { id } = useParams<{ id: string }>();
  const [vacancy, setVacancy] = useState<Vacancy | null>(null);
  const [applications, setApplications] = useState<Application[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();

  const loadData = async () => {
    if (!id) return;
    try {
      setLoading(true);
      setError(null);
      const [vacancyData, applicationsData] = await Promise.all([getVacancyById(id), getVacancyApplications(id)]);
      setVacancy(vacancyData);
      setApplications(applicationsData);
    } catch (fetchError: any) {
      setError(fetchError.response?.data?.message || "No pudimos cargar la información.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, [id]);

  if (loading) {
    return <Loader fullscreen label="Cargando postulaciones..." />;
  }

  if (error) {
    return <ErrorState title="Error al cargar" description={error} onRetry={loadData} />;
  }

  return (
    <section className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-semibold">Postulaciones de la vacante</h1>
          <p className="text-sm text-white/70">{vacancy?.title || "Vacante"}</p>
          {vacancy && (
            <div className="mt-2 text-xs text-white/50">
              <span>Empresa: {vacancy.company} · </span>
              <span>Cupo máximo: {vacancy.maxApplicants}</span>
            </div>
          )}
        </div>
        <Button variant="ghost" onClick={() => navigate(-1)}>
          Volver
        </Button>
      </div>

      {applications.length === 0 ? (
        <EmptyState title="Sin postulaciones" description="Aún no hay candidatos para esta vacante." />
      ) : (
        <div className="overflow-x-auto rounded-3xl border border-white/10 bg-white/5">
          <table className="min-w-full text-left text-sm">
            <thead className="text-xs uppercase tracking-wider text-white/40">
              <tr>
                <th className="px-4 py-3">Nombre</th>
                <th className="px-4 py-3">Correo</th>
                <th className="px-4 py-3">Fecha</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {applications.map((application) => (
                <tr key={application.id}>
                  <td className="px-4 py-3 font-semibold">{application.user?.name || "Desconocido"}</td>
                  <td className="px-4 py-3">{application.user?.email || "No disponible"}</td>
                  <td className="px-4 py-3">{application.createdAt ? new Date(application.createdAt).toLocaleDateString() : "Sin registro"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
};
