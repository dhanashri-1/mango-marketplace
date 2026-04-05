import { Router, type IRouter } from "express";
import { db, reviewsTable } from "@workspace/db";
import { eq } from "drizzle-orm";

const router: IRouter = Router();

// GET approved reviews
router.get("/", async (req, res) => {
  try {
    const reviews = await db
      .select()
      .from(reviewsTable)
      .where(eq(reviewsTable.approved, true));

    res.json(reviews);
  } catch (err) {
    req.log.error({ err }, "Failed to list reviews");
    res.status(500).json({ error: "Internal server error" });
  }
});

// GET all reviews (admin)
router.get("/all", async (req, res) => {
  try {
    const reviews = await db.select().from(reviewsTable);
    res.json(reviews);
  } catch (err) {
    req.log.error({ err }, "Failed to list all reviews");
    res.status(500).json({ error: "Internal server error" });
  }
});

// CREATE review
router.post("/", async (req, res) => {
  try {
    const [review] = await db
      .insert(reviewsTable)
      .values(req.body)
      .returning();

    res.status(201).json(review);
  } catch (err) {
    req.log.error({ err }, "Failed to create review");
    res.status(500).json({ error: "Internal server error" });
  }
});

// APPROVE review
router.put("/:id/approve", async (req, res) => {
  try {
    const idStr = req.params.id;
    if (!idStr) {
      return res.status(400).json({ error: "Review ID required" });
    }
    const id = Number(idStr);
    if (isNaN(id) || id <= 0) {
      return res.status(400).json({ error: "Invalid review ID" });
    }

    const [review] = await db
      .update(reviewsTable)
      .set({ approved: true })
      .where(eq(reviewsTable.id, id))
      .returning();

    if (!review) {
      return res.status(404).json({ error: "Review not found" });
    }

    res.json(review);
  } catch (err) {
    req.log.error({ err }, "Failed to approve review");
    res.status(500).json({ error: "Internal server error" });
  }
});

// DELETE review
router.delete("/:id", async (req, res) => {
  try {
    const idStr = req.params.id;
    if (!idStr) {
      return res.status(400).json({ error: "Review ID required" });
    }
    const id = Number(idStr);
    if (isNaN(id) || id <= 0) {
      return res.status(400).json({ error: "Invalid review ID" });
    }

    await db.delete(reviewsTable).where(eq(reviewsTable.id, id));

    return res.status(204).end();
  } catch (err) {
    req.log.error({ err }, "Failed to delete review");
    return res.status(500).json({ error: "Internal server error" });
  }
});

export default router;