import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Vacancy } from "../../types/api";
import { getVacancies, deleteVacancy } from "../../api/vacancies";
import { Button } from "../../components/ui/Button";
import { Loader } from "../../components/ui/Loader";
import { ErrorState } from "../../components/ui/ErrorState";
import { EmptyState } from "../../components/ui/EmptyState";
import { Modal } from "../../components/ui/Modal";
import { useToast } from "../../components/ui/Toast";

export const ManagerVacanciesPage = () => {
  const [vacancies, setVacancies] = useState<Vacancy[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [vacancyToDelete, setVacancyToDelete] = useState<Vacancy | null>(null);
  const [deleting, setDeleting] = useState(false);
  const navigate = useNavigate();
  const { showToast } = useToast();

  const loadData = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await getVacancies();
      setVacancies(data);
    } catch (fetchError: any) {
      setError(fetchError.response?.data?.message || "No pudimos cargar las vacantes.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const confirmDelete = async () => {
    if (!vacancyToDelete) return;
    try {
      setDeleting(true);
      await deleteVacancy(vacancyToDelete.id);
      showToast({ type: "success", title: "Vacante eliminada", description: "Se actualizó el listado" });
      setVacancyToDelete(null);
      await loadData();
    } catch (deleteError: any) {
      const message = deleteError.response?.data?.message || "No pudimos eliminar la vacante.";
      showToast({ type: "error", title: "Error al eliminar", description: message });
    } finally {
      setDeleting(false);
    }
  };

  if (loading) {
    return <Loader fullscreen label="Cargando vacantes..." />;
  }

  if (error) {
    return <ErrorState title="No pudimos cargar las vacantes" description={error} onRetry={loadData} />;
  }

  return (
    <section className="space-y-6">
      <header className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-semibold">Administrar vacantes</h1>
          <p className="text-sm text-white/70">Crea, edita o elimina oportunidades.</p>
        </div>
        <Button onClick={() => navigate("/manager/vacancies/new")}>Crear vacante</Button>
      </header>

      {vacancies.length === 0 ? (
        <EmptyState title="Sin vacantes" description="Crea la primera vacante para comenzar." actionLabel="Crear vacante" onAction={() => navigate("/manager/vacancies/new")} />
      ) : (
        <div className="overflow-x-auto rounded-3xl border border-white/10 bg-white/5">
          <table className="min-w-full text-left text-sm">
            <thead className="text-xs uppercase tracking-wider text-white/40">
              <tr>
                <th className="px-4 py-3">Título</th>
                <th className="px-4 py-3">Empresa</th>
                <th className="px-4 py-3">Ubicación</th>
                <th className="px-4 py-3">Modalidad</th>
                <th className="px-4 py-3">Seniority</th>
                <th className="px-4 py-3">Cupo</th>
                <th className="px-4 py-3">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {vacancies.map((vacancy) => (
                <tr key={vacancy.id} className="text-white/80">
                  <td className="px-4 py-3 font-semibold">{vacancy.title}</td>
                  <td className="px-4 py-3">{vacancy.company}</td>
                  <td className="px-4 py-3">{vacancy.location}</td>
                  <td className="px-4 py-3">{vacancy.mode}</td>
                  <td className="px-4 py-3">{vacancy.seniority}</td>
                  <td className="px-4 py-3">{vacancy.maxApplicants}</td>
                  <td className="flex flex-wrap gap-2 px-4 py-3">
                    <Button variant="ghost" onClick={() => navigate(`/manager/vacancies/${vacancy.id}/applications`)}>
                      Ver postulaciones
                    </Button>
                    <Button variant="secondary" onClick={() => navigate(`/manager/vacancies/${vacancy.id}/edit`)}>
                      Editar
                    </Button>
                    <Button variant="danger" onClick={() => setVacancyToDelete(vacancy)}>
                      Eliminar
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <Modal
        title="¿Eliminar vacante?"
        open={Boolean(vacancyToDelete)}
        onClose={() => setVacancyToDelete(null)}
        actions={
          <Button variant="danger" onClick={confirmDelete} loading={deleting}>
            Eliminar
          </Button>
        }
      >
        Esta acción es permanente. ¿Deseas eliminar “{vacancyToDelete?.title}”?
      </Modal>
    </section>
  );
};
