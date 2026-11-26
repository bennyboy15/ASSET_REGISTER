import { getAssets } from "@/api/assets";
import { useQuery } from "@tanstack/react-query";

const assetsKey = ["assets"];

export function useAssets() {
    return useQuery({
        queryKey: assetsKey,
        queryFn: getAssets,
    });
}
