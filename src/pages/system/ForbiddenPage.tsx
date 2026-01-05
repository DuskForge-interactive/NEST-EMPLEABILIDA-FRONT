import { useNavigate } from "react-router-dom";
import { Button } from "../../components/ui/Button";

export const ForbiddenPage = () => {
  const navigate = useNavigate();
  return (
    <section className="flex flex-col items-center gap-4 rounded-3xl border border-white/10 bg-white/5 p-10 text-center">
      <h1 className="text-4xl font-semibold">403</h1>
      <p className="text-lg text-white">Acceso denegado</p>
      <p className="text-sm text-white/70">No tienes permisos para ver esta pantalla.</p>
      <Button onClick={() => navigate("/")}>Ir al inicio</Button>
    </section>
  );
};
