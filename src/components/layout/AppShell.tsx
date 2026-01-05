import { Outlet, useLocation } from "react-router-dom";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";

export const AppShell = () => {
  const location = useLocation();
  const isAuthRoute = location.pathname === "/login" || location.pathname === "/register";

  const containerWidth = isAuthRoute ? "max-w-lg" : "max-w-6xl";

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <Navbar />
      <main className={`mx-auto w-full ${containerWidth} px-4 pb-20 pt-28`}>
        <Outlet />
      </main>
      <Footer />
    </div>
  );
};
