import { api } from "./api";

type HealthResponse = { status: string };

export const getHealth = () => api.get<HealthResponse>("/api/health").then((r) => r.data);
