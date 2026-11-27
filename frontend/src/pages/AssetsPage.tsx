import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useAssetTypeWithAssets } from "@/hooks/assetTypes.hooks";
import { useNavigate, useParams } from "react-router-dom";

function AssetsPage() {
    const { id } = useParams<{ id: string }>();
    const { data: type, isLoading, isError } = useAssetTypeWithAssets(Number(id));
    const navigate = useNavigate();
    return (
        <div>
            <div className="flex items-center gap-4">
                <Button onClick={() => navigate("/")}>Back</Button>
                <h1>AssetsPage</h1>
            </div>
            <p>{id}</p>
            {isLoading ? (
                <Skeleton />
            ) : isError ? (
                <p className="text-center">ERROR</p>
            ) : (
                <ul>
                    {type?.assets?.map((asset) => (
                        <li key={asset.id}>{asset.name}</li>
                    ))}
                </ul>
            )}
        </div>
    );
}

export default AssetsPage;
