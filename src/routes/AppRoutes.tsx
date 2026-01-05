import { Navigate, Route, Routes } from "react-router-dom";
import { AppShell } from "../components/layout/AppShell";
import { LoginPage } from "../pages/auth/LoginPage";
import { RegisterPage } from "../pages/auth/RegisterPage";
import { VacanciesPage } from "../pages/coder/VacanciesPage";
import { VacancyDetailPage } from "../pages/coder/VacancyDetailPage";
import { MyApplicationsPage } from "../pages/coder/MyApplicationsPage";
import { ManagerVacanciesPage } from "../pages/manager/ManagerVacanciesPage";
import { ManagerVacancyFormPage } from "../pages/manager/ManagerVacancyFormPage";
import { ManagerVacancyApplicationsPage } from "../pages/manager/ManagerVacancyApplicationsPage";
import { ManagerMetricsPage } from "../pages/manager/ManagerMetricsPage";
import { ForbiddenPage } from "../pages/system/ForbiddenPage";
import { NotFoundPage } from "../pages/system/NotFoundPage";
import { ProtectedRoute } from "./ProtectedRoute";
import { RoleRoute } from "./RoleRoute";

export const AppRoutes = () => (
  <Routes>
    <Route element={<AppShell />}>
      <Route index element={<Navigate to="/login" replace />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />

      <Route element={<ProtectedRoute />}>
        <Route element={<RoleRoute role="CODER" />}>
          <Route path="/vacancies" element={<VacanciesPage />} />
          <Route path="/vacancies/:id" element={<VacancyDetailPage />} />
          <Route path="/me/applications" element={<MyApplicationsPage />} />
        </Route>

        <Route element={<RoleRoute role="MANAGER" />}>
          <Route path="/manager/vacancies" element={<ManagerVacanciesPage />} />
          <Route path="/manager/vacancies/new" element={<ManagerVacancyFormPage />} />
          <Route path="/manager/vacancies/:id/edit" element={<ManagerVacancyFormPage />} />
          <Route path="/manager/vacancies/:id/applications" element={<ManagerVacancyApplicationsPage />} />
          <Route path="/manager/metrics" element={<ManagerMetricsPage />} />
        </Route>
      </Route>

      <Route path="/forbidden" element={<ForbiddenPage />} />
      <Route path="/not-found" element={<NotFoundPage />} />
      <Route path="*" element={<NotFoundPage />} />
    </Route>
  </Routes>
);
