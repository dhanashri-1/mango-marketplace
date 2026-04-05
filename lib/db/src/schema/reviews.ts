import { pgTable, serial, text, integer, boolean, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const reviewsTable = pgTable("reviews", {
  id: serial("id").primaryKey(),

  customerName: text("customer_name").notNull(),

  rating: integer("rating").notNull(), // 1–5 stars
  comment: text("comment").notNull(),

  approved: boolean("approved").notNull().default(false),

  createdAt: timestamp("created_at").notNull().defaultNow(),
});

// Validation schema
export const insertReviewSchema = createInsertSchema(reviewsTable).omit({
  id: true,
  createdAt: true,
  approved: true,
});

// Types
export type InsertReview = z.infer<typeof insertReviewSchema>;
export type Review = typeof reviewsTable.$inferSelect;