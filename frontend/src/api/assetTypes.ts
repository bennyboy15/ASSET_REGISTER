import { api } from "./api";

type AssetType = {
    id: number;
    name: string;
};

export const getAssetTypes = () => api.get<AssetType[]>("/api/assetTypes").then((r) => r.data);
