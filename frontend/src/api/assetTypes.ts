import { api } from "./api";
import type { Asset } from "./assets";

type AssetType = {
    id: number;
    name: string;
};

// /api/assetTypes
export const getAssetTypes = () => api.get<AssetType[]>("/api/assetTypes").then((r) => r.data);

// /api/assetTypes?include=assets
export type AssetTypeWithAssets = AssetType & { assets: Asset[] };
export const getAssetTypesWithAssets = () => api.get<AssetTypeWithAssets[]>("/api/assetTypes", { params: { include: "assets" } }).then((r) => r.data);

// /api/assetTypes/:id?include=assets
export const getAssetTypeWithAssets = (id: number) =>
    api.get<AssetTypeWithAssets>(`/api/assetTypes/${id}`, { params: { include: "assets" } }).then((r) => r.data);
