export type Role = "CODER" | "MANAGER" | "UNKNOWN";

export interface Vacancy {
  id: string;
  title: string;
  description: string;
  technologies: string[];
  seniority: string;
  softSkills: string[];
  location: string;
  mode: string;
  salaryRange: string;
  company: string;
  maxApplicants: number;
  applicationsCount?: number;
  createdAt?: string;
  updatedAt?: string;
}

export interface Application {
  id: string;
  vacancy: Vacancy;
  createdAt?: string;
  user?: {
    id: string;
    name?: string;
    email?: string;
  };
}

export interface MetricsResponse {
  totalApplications: number;
  byVacancy: {
    vacancyId: string;
    title: string;
    applications: number;
  }[];
}

export interface ApiResponse<T> {
  message: string;
  data: T;
}
