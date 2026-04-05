import { drizzle } from "drizzle-orm/node-postgres";
import pg from "pg";

import { productsTable } from "./schema/products";
import { ordersTable } from "./schema/orders";
import { reviewsTable } from "./schema/reviews";

const { Pool } = pg;

if (!process.env.DATABASE_URL) {
  throw new Error("❌ DATABASE_URL is not set! Check your .env file.");
}

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

export const db = drizzle(pool);

export { productsTable, ordersTable, reviewsTable };