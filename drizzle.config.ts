import { defineConfig } from "drizzle-kit";
import dotenv from "dotenv";

dotenv.config();

export default defineConfig({
  schema: "./lib/db/src/schema",   // ✅ correct path
  out: "./drizzle",                // migrations folder
  dialect: "postgresql",           // ✅ REQUIRED
  dbCredentials: {
    url: process.env.DATABASE_URL!,
  },
});