import api from "./axios";
import { Application, MetricsResponse } from "../types/api";

const parseResponse = <T>(response: any): T => {
  if (response?.data?.data) return response.data.data as T;
  if (response?.data) return response.data as T;
  return response as T;
};

export const getMyApplications = async () => {
  const response = await api.get("/me/applications");
  return parseResponse<Application[]>(response);
};

export const getVacancyApplications = async (id: string) => {
  const response = await api.get(`/vacancies/${id}/applications`);
  return parseResponse<Application[]>(response);
};

export const getApplicationsMetrics = async () => {
  const response = await api.get("/applications/metrics");
  return parseResponse<MetricsResponse>(response);
};
