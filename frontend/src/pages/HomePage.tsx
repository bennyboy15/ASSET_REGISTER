import { Card, CardContent, CardTitle } from "@/components/ui/card";
import { useGetHealth } from "@/hooks/health.hooks";

export default function HomePage() {
    const { data: health, isPending, isError } = useGetHealth();

    return (
        <div className="p-8">
            <Card className="p-2">
                <CardTitle>HomePage</CardTitle>
                <CardContent className="text-green-500 font-bold text-lg">{isPending ? "Loading..." : isError ? "API unreachable" : health.status}</CardContent>
            </Card>
        </div>
    );
}
