import { z } from "zod";

export const idParam = z.object({ id: z.coerce.number().int().positive() });

// ASSET TYPES
export const assetTypeCreate = z.object({
    name: z.string().min(1, { error: "Asset Type name required" }),
});

export const assetTypeUpdate = assetTypeCreate.partial().refine((data) => Object.keys(data).length > 0, { message: "At least one field is required" });

// ASSETS
export const assetCreate = z.object({
    name: z.string().min(1, { error: "Asset name required" }),
    lastService: z.date().min(1, { error: "Last service required" }),
    nextService: z.date().min(1, { error: "Next service required" }),
});

export const assetUpdate = assetCreate.partial().refine((data) => Object.keys(data).length > 0, { message: "At least one field is required" });
