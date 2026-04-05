import { pgTable, serial, text, numeric, timestamp, jsonb } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const ordersTable = pgTable("orders", {
  id: serial("id").primaryKey(),

  customerName: text("customer_name").notNull(),
  phone: text("phone").notNull(),

  address: text("address").notNull(),
  city: text("city").notNull(),
  state: text("state").notNull(),
  pincode: text("pincode").notNull(),

  items: jsonb("items").notNull(), // [{ productId, name, price, qty }]

  totalAmount: numeric("total_amount", { precision: 10, scale: 2 })
    .$type<number>() // 🔥 IMPORTANT FIX
    .notNull(),

  status: text("status").notNull().default("pending"),

  notes: text("notes"),

  createdAt: timestamp("created_at").notNull().defaultNow(),
});

// Validation schema
export const insertOrderSchema = createInsertSchema(ordersTable).omit({
  id: true,
  createdAt: true,
  status: true,
});

// Types
export type InsertOrder = z.infer<typeof insertOrderSchema>;
export type Order = typeof ordersTable.$inferSelect;