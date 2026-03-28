import { Router, type IRouter } from "express";
import { db, reviewsTable } from "@workspace/db";
import { eq } from "drizzle-orm";

const router: IRouter = Router();

router.get("/reviews", async (req, res) => {
  try {
    const reviews = await db.select().from(reviewsTable).where(eq(reviewsTable.approved, true));
    res.json(reviews);
  } catch (err) {
    req.log.error({ err }, "Failed to list reviews");
    res.status(500).json({ error: "Internal server error" });
  }
});

router.get("/reviews/all", async (req, res) => {
  try {
    const reviews = await db.select().from(reviewsTable);
    res.json(reviews);
  } catch (err) {
    req.log.error({ err }, "Failed to list all reviews");
    res.status(500).json({ error: "Internal server error" });
  }
});

router.post("/reviews", async (req, res) => {
  try {
    const { customerName, rating, comment } = req.body;
    const [review] = await db.insert(reviewsTable).values({
      customerName,
      rating: Number(rating),
      comment,
      approved: false,
    }).returning();
    res.status(201).json(review);
  } catch (err) {
    req.log.error({ err }, "Failed to create review");
    res.status(500).json({ error: "Internal server error" });
  }
});

router.put("/reviews/:id/approve", async (req, res) => {
  try {
    const id = parseInt(req.params.id, 10);
    const [review] = await db.update(reviewsTable).set({ approved: true }).where(eq(reviewsTable.id, id)).returning();
    if (!review) {
      res.status(404).json({ error: "Review not found" });
      return;
    }
    res.json(review);
  } catch (err) {
    req.log.error({ err }, "Failed to approve review");
    res.status(500).json({ error: "Internal server error" });
  }
});

router.delete("/reviews/:id", async (req, res) => {
  try {
    const id = parseInt(req.params.id, 10);
    await db.delete(reviewsTable).where(eq(reviewsTable.id, id));
    res.status(204).end();
  } catch (err) {
    req.log.error({ err }, "Failed to delete review");
    res.status(500).json({ error: "Internal server error" });
  }
});

export default router;
