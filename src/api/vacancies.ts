import api from "./axios";
import { Vacancy } from "../types/api";

export interface VacancyFilters {
  technology?: string;
  seniority?: string;
}

const parseResponse = <T>(response: any): T => {
  if (response?.data?.data) return response.data.data as T;
  if (response?.data) return response.data as T;
  return response as T;
};

export const getVacancies = async (filters: VacancyFilters = {}) => {
  const params: Record<string, string> = {};
  if (filters.technology) params.technology = filters.technology;
  if (filters.seniority && filters.seniority !== "Todos") params.seniority = filters.seniority;
  const response = await api.get("/vacancies", { params });
  return parseResponse<Vacancy[]>(response);
};

export const getVacancyById = async (id: string) => {
  const response = await api.get(`/vacancies/${id}`);
  return parseResponse<Vacancy>(response);
};

export const createVacancy = async (data: Partial<Vacancy>) => {
  const response = await api.post("/vacancies", data);
  return parseResponse<Vacancy>(response);
};

export const updateVacancy = async (id: string, data: Partial<Vacancy>) => {
  const response = await api.patch(`/vacancies/${id}`, data);
  return parseResponse<Vacancy>(response);
};

export const deleteVacancy = async (id: string) => {
  const response = await api.delete(`/vacancies/${id}`);
  return parseResponse<{ message: string }>(response);
};

export const applyToVacancy = async (id: string) => {
  const response = await api.post(`/vacancies/${id}/apply`);
  return parseResponse<{ message: string }>(response);
};
