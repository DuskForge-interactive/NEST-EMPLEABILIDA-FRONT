import { useNavigate } from "react-router-dom";
import { Button } from "../../components/ui/Button";

export const NotFoundPage = () => {
  const navigate = useNavigate();
  return (
    <section className="flex flex-col items-center gap-4 rounded-3xl border border-white/10 bg-white/5 p-10 text-center">
      <h1 className="text-4xl font-semibold">404</h1>
      <p className="text-lg text-white">Página no encontrada</p>
      <p className="text-sm text-white/70">Lo que buscas no existe o fue movido.</p>
      <Button onClick={() => navigate("/")}>Volver</Button>
    </section>
  );
};
