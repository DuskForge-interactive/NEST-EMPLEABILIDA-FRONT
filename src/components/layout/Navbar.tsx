import { Link, useLocation } from "react-router-dom";
import { useMemo } from "react";
import { useAuth } from "../../auth/AuthContext";
import { Button } from "../ui/Button";
import { Badge } from "../ui/Badge";

interface NavItem {
  label: string;
  path: string;
}

const publicLinks: NavItem[] = [
  { label: "Iniciar sesión", path: "/login" },
  { label: "Registrarse", path: "/register" }
];

const coderLinks: NavItem[] = [
  { label: "Vacantes", path: "/vacancies" },
  { label: "Mis postulaciones", path: "/me/applications" }
];

const managerLinks: NavItem[] = [
  { label: "Administrar vacantes", path: "/manager/vacancies" },
  { label: "Métricas", path: "/manager/metrics" }
];

export const Navbar = () => {
  const { isAuthenticated, role, logout } = useAuth();
  const location = useLocation();

  const links = useMemo(() => {
    if (!isAuthenticated) return publicLinks;
    if (role === "MANAGER") return managerLinks;
    return coderLinks;
  }, [isAuthenticated, role]);

  const brandTarget = role === "MANAGER" ? "/manager/vacancies" : "/vacancies";

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-white/10 bg-slate-950/80 backdrop-blur-lg">
      <nav className="mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-4">
        <Link to={isAuthenticated ? brandTarget : "/login"} className="text-lg font-semibold tracking-wide text-white">
          Empleabilidad
        </Link>

        <div className="flex items-center gap-4 text-sm">
          {links.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`rounded-full px-3 py-1 font-medium ${
                location.pathname.startsWith(item.path) ? "bg-brand-500/20 text-brand-100" : "text-white/70 hover:text-white"
              }`}
            >
              {item.label}
            </Link>
          ))}
          {isAuthenticated ? (
            <>
              <Badge variant="outline">{role}</Badge>
              <Button variant="ghost" onClick={logout}>
                Cerrar sesión
              </Button>
            </>
          ) : null}
        </div>
      </nav>
    </header>
  );
};
