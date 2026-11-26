import { getAssetTypes } from "@/api/assetTypes";
import { useQuery } from "@tanstack/react-query";

const assetTypesKey = ["assetTypes"];

export function useAssetTypes() {
    return useQuery({
        queryKey: assetTypesKey,
        queryFn: getAssetTypes,
    });
}
