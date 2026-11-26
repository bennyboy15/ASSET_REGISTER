import { getHealth } from "@/api/health";
import { useQuery } from "@tanstack/react-query";

export function useGetHealth() {
    return useQuery({
        queryKey: ["health"],
        queryFn: getHealth, // stored in src/api/*
    });
}
