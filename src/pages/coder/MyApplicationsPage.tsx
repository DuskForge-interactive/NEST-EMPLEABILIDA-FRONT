import { useEffect, useState, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { getMyApplications } from "../../api/applications";
import { Application } from "../../types/api";
import { Loader } from "../../components/ui/Loader";
import { EmptyState } from "../../components/ui/EmptyState";
import { ErrorState } from "../../components/ui/ErrorState";
import { Button } from "../../components/ui/Button";
import { useAuth } from "../../auth/AuthContext";

export const MyApplicationsPage = () => {
  const [applications, setApplications] = useState<Application[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();
  const { isAuthenticated, role } = useAuth();

  const loadData = useCallback(async () => {
    if (!isAuthenticated || role !== "CODER") {
      setLoading(false);
      return;
    }
    try {
      setLoading(true);
      setError(null);
      const data = await getMyApplications();
      setApplications(data);
    } catch (fetchError: any) {
      setError(fetchError.response?.data?.message || "No pudimos cargar tus postulaciones.");
    } finally {
      setLoading(false);
    }
  }, [isAuthenticated, role]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  if (loading) {
    return <Loader fullscreen label="Cargando postulaciones..." />;
  }

  if (error) {
    return <ErrorState title="No pudimos cargar la información" description={error} onRetry={loadData} />;
  }

  if (applications.length === 0) {
    return <EmptyState title="Aún no te has postulado" description="Explora las vacantes disponibles para comenzar." actionLabel="Ver vacantes" onAction={() => navigate("/vacancies")} />;
  }

  return (
    <section className="space-y-6">
      <header>
        <h1 className="text-3xl font-semibold">Mis postulaciones</h1>
        <p className="text-sm text-white/70">Sigue el estado de tus aplicaciones.</p>
      </header>
      <div className="overflow-x-auto rounded-3xl border border-white/10 bg-white/5">
        <table className="min-w-full text-left text-sm">
          <thead className="text-xs uppercase tracking-wider text-white/40">
            <tr>
              <th className="px-4 py-3">Vacante</th>
              <th className="px-4 py-3">Empresa</th>
              <th className="px-4 py-3">Modalidad</th>
              <th className="px-4 py-3">Ubicación</th>
              <th className="px-4 py-3">Seniority</th>
              <th className="px-4 py-3">Tecnologías</th>
              <th className="px-4 py-3">Acciones</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {applications.map((application) => (
              <tr key={application.id} className="text-white/80">
                <td className="px-4 py-3 font-semibold">{application.vacancy?.title || "-"}</td>
                <td className="px-4 py-3">{application.vacancy?.company || "-"}</td>
                <td className="px-4 py-3">{application.vacancy?.mode || "-"}</td>
                <td className="px-4 py-3">{application.vacancy?.location || "-"}</td>
                <td className="px-4 py-3">{application.vacancy?.seniority || "-"}</td>
                <td className="px-4 py-3">
                  <div className="flex flex-wrap gap-1">
                    {application.vacancy?.technologies?.map((tech) => (
                      <span key={tech} className="rounded-full bg-brand-500/10 px-2 py-0.5 text-[10px] text-brand-100">
                        {tech}
                      </span>
                    ))}
                  </div>
                </td>
                <td className="px-4 py-3">
                  {application.vacancy?.id && (
                    <Button variant="ghost" onClick={() => navigate(`/vacancies/${application.vacancy?.id}`)}>
                      Ver vacante
                    </Button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
};
