import { getAssetTypes, getAssetTypesWithAssets } from "@/api/assetTypes";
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
