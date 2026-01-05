import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { registerUnauthorizedHandler } from "../api/axios";
import { Role } from "../types/api";
import { clearSession, getSession, saveSession } from "./storage";
import { getRoleFromToken } from "./utils";
import { useToast } from "../components/ui/Toast";

interface AuthContextValue {
  token: string | null;
  role: Role;
  isAuthenticated: boolean;
  initializing: boolean;
  login: (token: string) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [token, setToken] = useState<string | null>(null);
  const [role, setRole] = useState<Role>("UNKNOWN");
  const [initializing, setInitializing] = useState(true);
  const { showToast } = useToast();
  const navigate = useNavigate();
  const isHandlingUnauthorized = useRef(false);

  useEffect(() => {
    try {
      const session = getSession();
      if (session.token) {
        setToken(session.token);
        setRole(session.role);
      }
    } catch (error) {
      clearSession();
    } finally {
      setInitializing(false);
    }
  }, []);

  const login = useCallback(
    (newToken: string) => {
      const detectedRole = getRoleFromToken(newToken);
      setToken(newToken);
      setRole(detectedRole);
      saveSession(newToken, detectedRole);
    },
    []
  );

  const logout = useCallback(() => {
    clearSession();
    setToken(null);
    setRole("UNKNOWN");
    navigate("/login");
  }, [navigate]);

  useEffect(() => {
    registerUnauthorizedHandler((message) => {
      if (isHandlingUnauthorized.current) return;
      isHandlingUnauthorized.current = true;
      clearSession();
      setToken(null);
      setRole("UNKNOWN");
      showToast({
        type: "error",
        title: "Sesión expirada",
        description: message || "Vuelve a iniciar sesión."
      });
      navigate("/login");
      setTimeout(() => {
        isHandlingUnauthorized.current = false;
      }, 500);
    });
  }, [navigate, showToast]);

  const value = useMemo(
    () => ({
      token,
      role,
      initializing,
      login,
      logout,
      isAuthenticated: Boolean(token)
    }),
    [token, role, initializing, login, logout]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth debe usarse dentro de AuthProvider");
  }
  return context;
};
