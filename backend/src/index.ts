import { serve } from "@hono/node-server";
import "dotenv/config";
import { Hono } from "hono";
import { cors } from "hono/cors";
import { HTTPException } from "hono/http-exception";
import { logger } from "hono/logger";
import { assetsRouter } from "./routes/assets.routes.js";
import { assetTypesRouter } from "./routes/assetTypes.routes.js";

const app = new Hono();

app.use("/api/*", cors()); // add {origin: } when running in production
app.use(logger());

// ROUTES
app.route("/api/assets", assetsRouter);
app.route("/api/assetTypes", assetTypesRouter);
app.get("/api/health", (c) => {
    return c.json({ status: "ok" });
});

app.notFound((c) => {
    return c.json({ error: `Not found: ${c.req.method} ${c.req.path}` }, 404);
});

// Throw `new HTTPException(400, { message: "..." })` in a route to return a specific status.
app.onError((err, c) => {
    if (err instanceof HTTPException) {
        return c.json({ error: err.message }, err.status);
    }
    console.error(err);
    return c.json({ error: "Internal server error" }, 500);
});

serve(
    {
        fetch: app.fetch,
        port: Number(process.env.PORT) || 3000,
    },
    (info) => {
        console.log(`Server is running on http://localhost:${info.port}`);
    },
);
