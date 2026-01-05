import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Vacancy } from "../../types/api";
import { VacancyForm, VacancyPayload } from "../../components/vacancies/VacancyForm";
import { Button } from "../../components/ui/Button";
import { Loader } from "../../components/ui/Loader";
import { useToast } from "../../components/ui/Toast";
import { createVacancy, getVacancyById, updateVacancy } from "../../api/vacancies";

export const ManagerVacancyFormPage = () => {
  const { id } = useParams<{ id: string }>();
  const isEditing = Boolean(id);
  const [vacancy, setVacancy] = useState<Vacancy | null>(null);
  const [loading, setLoading] = useState(isEditing);
  const [saving, setSaving] = useState(false);
  const { showToast } = useToast();
  const navigate = useNavigate();

  useEffect(() => {
    const fetchVacancy = async () => {
      if (!id) return;
      try {
        setLoading(true);
        const data = await getVacancyById(id);
        setVacancy(data);
      } catch (error: any) {
        showToast({ type: "error", title: "No pudimos cargar la vacante", description: error.response?.data?.message || "Intenta más tarde." });
      } finally {
        setLoading(false);
      }
    };
    if (isEditing) {
      fetchVacancy();
    }
  }, [id, isEditing, showToast]);

  const handleSubmit = async (values: VacancyPayload) => {
    try {
      setSaving(true);
      if (isEditing && id) {
        await updateVacancy(id, values);
        showToast({ type: "success", title: "Vacante actualizada", description: "Los cambios se guardaron." });
      } else {
        await createVacancy(values);
        showToast({ type: "success", title: "Vacante creada", description: "Ya puedes verla en el listado." });
      }
      navigate("/manager/vacancies");
    } catch (error: any) {
      showToast({ type: "error", title: "Error al guardar", description: error.response?.data?.message || "Revisa los datos e intenta de nuevo." });
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return <Loader fullscreen label="Cargando vacante..." />;
  }

  return (
    <section className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-semibold">{isEditing ? "Editar vacante" : "Crear vacante"}</h1>
          <p className="text-sm text-white/70">{isEditing ? "Actualiza los datos necesarios" : "Completa el formulario para publicar."}</p>
        </div>
        <Button variant="ghost" onClick={() => navigate(-1)}>
          Volver
        </Button>
      </div>
      <VacancyForm defaultValues={vacancy || undefined} onSubmit={handleSubmit} loading={saving} />
    </section>
  );
};
