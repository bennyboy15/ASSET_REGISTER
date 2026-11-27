import { User, X } from "lucide-react";
import type { ReactNode } from "react";
import { Button } from "./ui/button";
import { Card, CardContent, CardHeader } from "./ui/card";

interface Props {
    title: string;
    subtitle: string;
    children: ReactNode;
    closeButton: boolean;
    onClose?: () => void;
}

function Container({ title, subtitle, children, closeButton, onClose }: Props) {
    return (
        <Card className="p-0 m-0 flex flex-col gap-0">
            <CardHeader className="flex items-center justify-between border-b border-border p-2 pl-4">
                <div className="flex gap-4 items-center">
                    <User color="#2e6eb9" className=" bg-blue-100 p-1 rounded-full" size={30} />
                    <div className="flex flex-col">
                        <h3 className="text-lg text-gray-800 font-semibold align-bottom">{title}</h3>
                        <p className="text-[10px] text-gray-500 align-top">{subtitle}</p>
                    </div>
                </div>
                {closeButton === true && (
                    <Button variant={"ghost"} onClick={onClose}>
                        <X />
                    </Button>
                )}
            </CardHeader>
            <CardContent className="p-2">{children}</CardContent>
        </Card>
    );
}

export default Container;
