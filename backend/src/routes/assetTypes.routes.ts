import { zValidator } from "@hono/zod-validator";
import { eq } from "drizzle-orm";
import { Hono } from "hono";
import { db } from "../db/index.js";
import { assetTypes } from "../db/schema.js";
import { assetTypeCreate, assetTypeUpdate, idParam } from "../zodSchemas.js";

export const assetTypesRouter = new Hono();

// GET /assetTypes            -> asset types only
// GET /assetTypes?include=assets -> asset types with their assets
assetTypesRouter.get("/", async (c) => {
    const withAssets = c.req.query("include") === "assets";
    return c.json(await db.query.assetTypes.findMany({ with: withAssets ? { assets: true } : undefined }));
});

// GET /assetTypes/:id
// GET /assetTypes/:id?include=assets
assetTypesRouter.get("/:id", zValidator("param", idParam), async (c) => {
    const { id } = c.req.valid("param");
    const withAssets = c.req.query("include") === "assets";
    const assetType = await db.query.assetTypes.findFirst({
        where: eq(assetTypes.id, id),
        with: withAssets ? { assets: true } : undefined,
    });
    return assetType ? c.json(assetType) : c.json({ message: "Asset Type not found" }, 404);
});

// POST /assetTypes
assetTypesRouter.post("/", zValidator("json", assetTypeCreate), async (c) => {
    const [newAssetType] = await db.insert(assetTypes).values(c.req.valid("json")).returning();
    return c.json(newAssetType, 201);
});

// PATCH /assetTypes/:id
assetTypesRouter.patch("/:id", zValidator("param", idParam), zValidator("json", assetTypeUpdate), async (c) => {
    const { id } = c.req.valid("param");
    const [updatedAssetType] = await db.update(assetTypes).set(c.req.valid("json")).where(eq(assetTypes.id, id)).returning();
    return updatedAssetType ? c.json(updatedAssetType) : c.json({ message: "Asset Type not found" }, 404);
});

// DELETE /assetTypes/:id
assetTypesRouter.delete("/:id", zValidator("param", idParam), async (c) => {
    const { id } = c.req.valid("param");
    const [deletedAssetType] = await db.delete(assetTypes).where(eq(assetTypes.id, id)).returning();
    return deletedAssetType ? c.body(null, 204) : c.json({ message: "Asset Type not found" }, 404);
});
