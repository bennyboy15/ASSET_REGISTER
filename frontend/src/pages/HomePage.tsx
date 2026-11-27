import Container from "@/components/Container";
import { Card, CardContent, CardTitle } from "@/components/ui/card";
import { useAssets } from "@/hooks/assets.hooks";
import { useAssetTypes, useAssetTypesWithAssets } from "@/hooks/assetTypes.hooks";
import { useGetHealth } from "@/hooks/health.hooks";
import { useNavigate } from "react-router-dom";

export default function HomePage() {
    const { data: health, isLoading, isError } = useGetHealth();
    const { data: assets } = useAssets();
    const { data: assetTypes } = useAssetTypes();
    const { data: assetTypesWithAssets } = useAssetTypesWithAssets();

    const navigate = useNavigate();

    return (
        <div className="flex flex-col gap-8 p-8">
            <Card className="p-2">
                <CardTitle>HomePage</CardTitle>
                <CardContent className="text-green-500 font-bold text-lg">
                    {isLoading ? "Loading..." : isError ? "API unreachable" : health?.status}
                </CardContent>
            </Card>

            <Container title="Asset Types" subtitle="Items can be group by below " closeButton={true}>
                <ul>
                    {assetTypes?.map((a) => (
                        <li key={a.id}>{a.name}</li>
                    ))}
                </ul>
            </Container>

            <Container title="Asset Types" subtitle="Items can be group by below " closeButton={true}>
                <ul>
                    {assetTypesWithAssets?.map((a) => (
                        <li key={a.id} onClick={() => navigate(`/type/${a.id}`)}>
                            <p>{a.name}</p>
                            <ul className="ml-4">
                                {a.assets.map((asset) => (
                                    <li key={asset.id}>{asset.name}</li>
                                ))}
                            </ul>
                        </li>
                    ))}
                </ul>
            </Container>

            <Container title="Assets" subtitle="Items with regular reminder intervals" closeButton={true}>
                <ul>
                    {assets?.map((a) => (
                        <li key={a.id}>{a.name}</li>
                    ))}
                </ul>
            </Container>
        </div>
    );
}
