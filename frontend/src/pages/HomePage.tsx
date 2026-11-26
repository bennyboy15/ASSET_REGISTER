import Container from "@/components/Container";
import { Card, CardContent, CardTitle } from "@/components/ui/card";
import { useAssets } from "@/hooks/assets.hooks";
import { useAssetTypes } from "@/hooks/assetTypes.hooks";
import { useGetHealth } from "@/hooks/health.hooks";

export default function HomePage() {
    const { data: health, isPending, isError } = useGetHealth();
    const { data: assets } = useAssets();
    const { data: assetTypes } = useAssetTypes();

    return (
        <div className="flex flex-col gap-8 p-8">
            <Card className="p-2">
                <CardTitle>HomePage</CardTitle>
                <CardContent className="text-green-500 font-bold text-lg">{isPending ? "Loading..." : isError ? "API unreachable" : health.status}</CardContent>
            </Card>
            <Card>
                <CardTitle>Asset Types</CardTitle>
                <CardContent>
                    <ul>
                        {assetTypes?.map((a) => (
                            <li key={a.id}>{a.name}</li>
                        ))}
                    </ul>
                </CardContent>
            </Card>
            <Card>
                <CardTitle>Assets</CardTitle>
                <CardContent>
                    <ul>
                        {assets?.map((a) => (
                            <li key={a.id}>{a.name}</li>
                        ))}
                    </ul>
                </CardContent>
            </Card>
            <Container title="Testing" subtitle="Sub dub" closeButton={true}>
                <p>Hi there</p>
            </Container>
        </div>
    );
}
