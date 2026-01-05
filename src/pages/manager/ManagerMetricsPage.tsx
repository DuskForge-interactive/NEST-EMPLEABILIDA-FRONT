import { useEffect, useState } from "react";
import { getApplicationsMetrics } from "../../api/applications";
import { MetricsResponse } from "../../types/api";
import { Loader } from "../../components/ui/Loader";
import { ErrorState } from "../../components/ui/ErrorState";
import { EmptyState } from "../../components/ui/EmptyState";

export const ManagerMetricsPage = () => {
  const [metrics, setMetrics] = useState<MetricsResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadMetrics = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await getApplicationsMetrics();
      setMetrics(data);
    } catch (fetchError: any) {
      setError(fetchError.response?.data?.message || "No pudimos cargar las métricas.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadMetrics();
  }, []);

  if (loading) {
    return <Loader fullscreen label="Calculando métricas..." />;
  }

  if (error) {
    return <ErrorState title="Error al cargar métricas" description={error} onRetry={loadMetrics} />;
  }

  if (!metrics) {
    return <EmptyState title="Sin datos aún" description="Crea vacantes y recibe postulaciones para ver métricas." />;
  }

  return (
    <section className="space-y-6">
      <header>
        <h1 className="text-3xl font-semibold">Métricas</h1>
        <p className="text-sm text-white/70">Visión general de las postulaciones.</p>
      </header>

      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-3xl border border-white/10 bg-white/5 p-6 text-center">
          <p className="text-xs uppercase tracking-[0.3em] text-white/50">Postulaciones totales</p>
          <p className="mt-2 text-4xl font-bold text-white">{metrics.totalApplications}</p>
        </div>
        <div className="rounded-3xl border border-white/10 bg-white/5 p-6 text-center">
          <p className="text-xs uppercase tracking-[0.3em] text-white/50">Vacantes con postulaciones</p>
          <p className="mt-2 text-4xl font-bold text-white">{metrics.byVacancy.length}</p>
        </div>
        <div className="rounded-3xl border border-white/10 bg-white/5 p-6 text-center">
          <p className="text-xs uppercase tracking-[0.3em] text-white/50">Promedio por vacante</p>
          <p className="mt-2 text-4xl font-bold text-white">
            {metrics.byVacancy.length ? (metrics.totalApplications / metrics.byVacancy.length).toFixed(1) : 0}
          </p>
        </div>
      </div>

      <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
        <h2 className="text-xl font-semibold">Postulaciones por vacante</h2>
        {metrics.byVacancy.length === 0 ? (
          <EmptyState title="Sin postulaciones" description="Cuando lleguen las primeras, verás el detalle aquí." />
        ) : (
          <ul className="mt-6 space-y-4">
            {metrics.byVacancy.map((item) => {
              const percentage = metrics.totalApplications ? Math.round((item.applications / metrics.totalApplications) * 100) : 0;
              return (
                <li key={item.vacancyId}>
                  <div className="flex items-center justify-between text-sm text-white/70">
                    <span className="font-medium text-white">{item.title}</span>
                    <span>{item.applications} apps</span>
                  </div>
                  <div className="mt-2 h-2 rounded-full bg-white/10">
                    <div className="h-2 rounded-full bg-brand-500" style={{ width: `${percentage}%` }} />
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </section>
  );
};
