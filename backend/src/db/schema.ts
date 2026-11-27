import { relations } from "drizzle-orm";
import { integer, pgTable, serial, text, timestamp } from "drizzle-orm/pg-core";

const timestamps = {
    createdAt: timestamp("createdAt").defaultNow().notNull(),
    updatedAt: timestamp("updatedAt")
        .defaultNow()
        .$onUpdate(() => new Date())
        .notNull(),
};

export const users = pgTable("users", {
    id: serial("id").primaryKey(),
    name: text("name").notNull(),
    email: text("email").notNull().unique(),
    createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export const assetTypes = pgTable("assetTypes", {
    id: serial("id").primaryKey(),
    name: text("name").notNull(),
    ...timestamps,
});

export const assets = pgTable("assets", {
    id: serial("id").primaryKey(),
    assetTypeId: integer("assetTypeId").references(() => assetTypes.id),
    name: text("name").notNull(),
    lastService: timestamp("lastService").notNull(),
    nextService: timestamp("nextService").notNull(),
    ...timestamps,
});

export const assetTypesRelations = relations(assetTypes, ({ many }) => ({
    assets: many(assets),
}));

export const assetsRelations = relations(assets, ({ one }) => ({
    assetType: one(assetTypes, {
        fields: [assets.assetTypeId],
        references: [assetTypes.id],
    }),
}));
