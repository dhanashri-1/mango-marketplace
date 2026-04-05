import { pgTable, serial, text, numeric, boolean, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const productsTable = pgTable("products", {
  id: serial("id").primaryKey(),

  name: text("name").notNull(),
  description: text("description").notNull(),

  price: numeric("price", { precision: 10, scale: 2 }).notNull(),

  unit: text("unit").notNull(), // e.g. kg, dozen
  category: text("category").notNull(), // e.g. Alphonso, Kesar

  imageUrl: text("image_url"),

  inStock: boolean("in_stock").notNull().default(true),
  featured: boolean("featured").notNull().default(false),

  createdAt: timestamp("created_at").notNull().defaultNow(),
});

// Zod schema for validation
export const insertProductSchema = createInsertSchema(productsTable).omit({
  id: true,
  createdAt: true,
});

// Types
export type InsertProduct = z.infer<typeof insertProductSchema>;
export type Product = typeof productsTable.$inferSelect;