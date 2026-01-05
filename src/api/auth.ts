import api from "./axios";

interface LoginPayload {
  email: string;
  password: string;
}

interface RegisterPayload {
  name: string;
  email: string;
  password: string;
}

export const loginRequest = async (payload: LoginPayload) => {
  const response = await api.post("/auth/login", payload);
  const body = response.data as { access_token?: string; data?: { access_token?: string }; message?: string };
  const token = body.access_token || body.data?.access_token;
  if (!token) {
    throw new Error("Token no disponible en la respuesta");
  }
  return { token, message: body.message || "Inicio de sesión exitoso" };
};

export const registerRequest = async (payload: RegisterPayload) => {
  const response = await api.post("/auth/register", payload);
  return response.data as { message: string };
};
