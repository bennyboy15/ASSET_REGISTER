import { api } from "./api";

type Asset = {
    id: number;
    name: string;
    lastService: string;
    nextService: string;
};

export const getAssets = () => api.get<Asset[]>("/api/assets").then((r) => r.data);
