import { zValidator } from "@hono/zod-validator";
import { eq } from "drizzle-orm";
import { Hono } from "hono";
import { db } from "../db/index.js";
import { assets } from "../db/schema.js";
import { assetCreate, assetUpdate, idParam } from "../zodSchemas.js";

export const assetsRouter = new Hono();

// GET /assets
assetsRouter.get("/", async (c) => {
    return c.json(await db.select().from(assets));
});

// GET /assets/:id
assetsRouter.get("/:id", zValidator("param", idParam), async (c) => {
    const { id } = c.req.valid("param");
    const [asset] = await db.select().from(assets).where(eq(assets.id, id));
    return asset ? c.json(asset) : c.json({ message: "Asset not found" }, 404);
});

// POST /assets
assetsRouter.post("/", zValidator("json", assetCreate), async (c) => {
    const [newAsset] = await db.insert(assets).values(c.req.valid("json")).returning();
    return c.json(newAsset, 201);
});

// PATCH /assets/:id
assetsRouter.patch("/:id", zValidator("param", idParam), zValidator("json", assetUpdate), async (c) => {
    const { id } = c.req.valid("param");
    const [updatedAsset] = await db.update(assets).set(c.req.valid("json")).where(eq(assets.id, id)).returning();
    return updatedAsset ? c.json(updatedAsset) : c.json({ message: "Asset not found" }, 404);
});

// DELETE /assets/:id
assetsRouter.delete("/:id", zValidator("param", idParam), async (c) => {
    const { id } = c.req.valid("param");
    const [deletedAsset] = await db.delete(assets).where(eq(assets.id, id)).returning();
    return deletedAsset ? c.body(null, 204) : c.json({ message: "Asset not found" }, 404);
});
