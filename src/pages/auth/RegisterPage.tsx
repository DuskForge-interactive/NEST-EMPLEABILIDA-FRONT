import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Input } from "../../components/ui/Input";
import { Button } from "../../components/ui/Button";
import { registerRequest } from "../../api/auth";
import { useToast } from "../../components/ui/Toast";
import { Link, useNavigate } from "react-router-dom";

const registerSchema = z.object({
  name: z.string().min(2, "Ingresa tu nombre"),
  email: z.string().email("Correo válido requerido"),
  password: z.string().min(8, "Mínimo 8 caracteres; recomienda mayúscula y número")
});

type RegisterFormValues = z.infer<typeof registerSchema>;

export const RegisterPage = () => {
  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm<RegisterFormValues>({ resolver: zodResolver(registerSchema) });
  const [loading, setLoading] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const navigate = useNavigate();
  const { showToast } = useToast();

  const onSubmit = async (values: RegisterFormValues) => {
    try {
      setLoading(true);
      setFormError(null);
      const response = await registerRequest(values);
      showToast({ type: "success", title: "Cuenta creada", description: response.message || "Ya puedes iniciar sesión." });
      navigate("/login");
    } catch (error: any) {
      const message = error.response?.data?.message || "No pudimos registrar tu cuenta.";
      setFormError(message);
      showToast({ type: "error", title: "Error al registrarse", description: message });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="space-y-6 rounded-3xl border border-white/10 bg-white/5 p-8">
      <div>
        <h1 className="text-3xl font-semibold">Crea tu cuenta</h1>
        <p className="text-sm text-white/70">Regístrate para aplicar a vacantes como CODER.</p>
      </div>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <Input label="Nombre completo" placeholder="Ada Lovelace" {...register("name")} error={errors.name?.message} />
        <Input label="Correo electrónico" type="email" placeholder="ada@example.com" {...register("email")} error={errors.email?.message} />
        <Input
          label="Contraseña"
          type="password"
          placeholder="Mínimo 8 caracteres, usa mayúscula y número"
          {...register("password")}
          error={errors.password?.message}
        />
        {formError && <p className="text-sm text-red-400">{formError}</p>}
        <Button type="submit" className="w-full" loading={loading}>
          Crear cuenta
        </Button>
      </form>
      <p className="text-sm text-white/50">
        ¿Ya tienes cuenta?{" "}
        <Link to="/login" className="text-brand-300 hover:text-brand-200">
          Inicia sesión
        </Link>
      </p>
    </section>
  );
};
