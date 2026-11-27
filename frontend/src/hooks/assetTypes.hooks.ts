import { getAssetTypes, getAssetTypesWithAssets, getAssetTypeWithAssets } from "@/api/assetTypes";
import { useQuery } from "@tanstack/react-query";

const assetTypesKey = ["assetTypes"];

export function useAssetTypes() {
    return useQuery({
        queryKey: assetTypesKey,
        queryFn: getAssetTypes,
    });
}

export function useAssetTypesWithAssets() {
    return useQuery({
        queryKey: [...assetTypesKey, "assets"],
        queryFn: getAssetTypesWithAssets,
    });
}

export function useAssetTypeWithAssets(id: number) {
    return useQuery({
        queryKey: [...assetTypesKey, "assets", id],
        queryFn: () => getAssetTypeWithAssets(id),
        enabled: Number.isInteger(id) && id > 0,
    });
}
