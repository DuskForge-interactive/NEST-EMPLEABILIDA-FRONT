import { Role } from "../types/api";

const TOKEN_KEY = "empleabilidad_token";
const ROLE_KEY = "empleabilidad_role";

export const saveSession = (token: string, role: Role) => {
  localStorage.setItem(TOKEN_KEY, token);
  localStorage.setItem(ROLE_KEY, role);
};

export const clearSession = () => {
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(ROLE_KEY);
};

export const getSession = () => {
  const token = localStorage.getItem(TOKEN_KEY);
  const role = (localStorage.getItem(ROLE_KEY) as Role | null) ?? "UNKNOWN";
  return { token, role };
};

export const getToken = () => localStorage.getItem(TOKEN_KEY);
