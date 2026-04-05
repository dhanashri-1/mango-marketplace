import express from "express";
import helmet from "helmet";
import cors from "cors";
import pino from "pino";
import pinoHttp from "pino-http";
import routes from "./routes";

const logger = pino({
  transport:
    process.env.NODE_ENV === "production"
      ? undefined
      : { target: "pino-pretty" },
});

const app = express();

app.use(express.json());
app.use(helmet());
app.use(cors());
app.use(pinoHttp({ logger }));

app.get("/", (req, res) => {
  res.send("🚀 Mango API Running");
});

// 🔥 TEMP DEBUG ROUTE
app.get("/debug", async (req, res) => {
  try {
    const { db, productsTable } = await import("@workspace/db");
    const result = await db.select().from(productsTable).limit(1);
    res.json({ success: true, result });
  } catch (err: any) {
    console.error("❌ DB ERROR:", err.message);
    res.json({ success: false, error: err.message });
  }
});

app.use("/api", routes);

app.use((req, res) => {
  res.status(404).json({ message: "Route not found" });
});

app.use((err: any, req: any, res: any, next: any) => {
  console.error("❌ ERROR:", err?.message);
  console.error("❌ STACK:", err?.stack);
  res.status(500).json({ error: err?.message || "Internal Server Error" });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  logger.info(`🚀 Server running on port ${PORT}`);
});