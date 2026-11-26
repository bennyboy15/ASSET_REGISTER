import { api } from "./api";

type AssetType = {
    id: number;
    name: string;
    lastService: string;
    nextService: string;
};

export const getAssets = () => api.get<AssetType[]>("/api/assets").then((r) => r.data);
