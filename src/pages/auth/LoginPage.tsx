import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Input } from "../../components/ui/Input";
import { Button } from "../../components/ui/Button";
import { useToast } from "../../components/ui/Toast";
import { loginRequest } from "../../api/auth";
import { useAuth } from "../../auth/AuthContext";
import { useNavigate, Link, useLocation } from "react-router-dom";
import { getRoleFromToken } from "../../auth/utils";

const loginSchema = z.object({
  email: z.string().email("Correo válido requerido"),
  password: z.string().min(6, "La contraseña debe tener al menos 6 caracteres")
});

type LoginFormValues = z.infer<typeof loginSchema>;

export const LoginPage = () => {
  const { register, handleSubmit, formState } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema)
  });
  const { errors } = formState;
  const [formError, setFormError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const { showToast } = useToast();
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const onSubmit = async (values: LoginFormValues) => {
    try {
      setFormError(null);
      setLoading(true);
      const { token, message } = await loginRequest(values);
      login(token);
      const role = getRoleFromToken(token);
      showToast({ type: "success", title: "Bienvenido", description: message || "Sesión iniciada." });
      const redirectPath = location.state?.from?.pathname;
      if (redirectPath) {
        navigate(redirectPath, { replace: true });
        return;
      }
      if (role === "MANAGER") {
        navigate("/manager/vacancies", { replace: true });
      } else {
        navigate("/vacancies", { replace: true });
      }
    } catch (error: any) {
      const message = error.response?.data?.message || "No pudimos iniciar sesión.";
      setFormError(message);
      showToast({ type: "error", title: "Error al iniciar sesión", description: message });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="space-y-6 rounded-3xl border border-white/10 bg-white/5 p-8">
      <div>
        <h1 className="text-3xl font-semibold">Iniciar sesión</h1>
        <p className="text-sm text-white/70">Ingresa con tus credenciales para acceder a las vacantes.</p>
      </div>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <Input label="Correo electrónico" type="email" placeholder="ada@example.com" {...register("email")} error={errors.email?.message} />
        <Input
          label="Contraseña"
          type="password"
          placeholder="••••••••"
          {...register("password")}
          error={errors.password?.message}
        />
        {formError && <p className="text-sm text-red-400">{formError}</p>}
        <Button type="submit" className="w-full" loading={loading}>
          Iniciar sesión
        </Button>
      </form>
      <p className="text-sm text-white/50">
        ¿No tienes cuenta?{" "}
        <Link to="/register" className="text-brand-300 hover:text-brand-200">
          Regístrate aquí
        </Link>
      </p>
    </section>
  );
};
