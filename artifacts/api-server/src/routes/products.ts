import { Router, type IRouter } from "express";
import { db, productsTable } from "@workspace/db";
import { eq, desc } from "drizzle-orm";

const router: IRouter = Router();

// ✅ GET all products
router.get("/", async (req, res) => {
  try {
    const { category } = req.query;

    let query = db.select().from(productsTable).orderBy(desc(productsTable.id));

    if (category && typeof category === "string") {
      query = db
        .select()
        .from(productsTable)
        .where(eq(productsTable.category, category))
        .orderBy(desc(productsTable.id));
    }

    const products = await query;

    // ✅ convert numeric fields properly
    res.json(
      products.map((p) => ({
        ...p,
        price: Number(p.price),
      }))
    );
  } catch (err) {
    req.log.error({ err }, "Failed to list products");
    res.status(500).json({ error: "Internal server error" });
  }
});

// ✅ GET single product
router.get("/:id", async (req, res) => {
  try {
    const id = Number(req.params.id);

    if (!id || isNaN(id)) {
      return res.status(400).json({ error: "Invalid product ID" });
    }

    const [product] = await db
      .select()
      .from(productsTable)
      .where(eq(productsTable.id, id));

    if (!product) {
      return res.status(404).json({ error: "Product not found" });
    }

    res.json({
      ...product,
      price: Number(product.price),
    });
  } catch (err) {
    req.log.error({ err }, "Failed to get product");
    res.status(500).json({ error: "Internal server error" });
  }
});

// ✅ CREATE product
router.post("/", async (req, res) => {
  try {
    const data = {
      ...req.body,
      price: String(req.body.price), // drizzle numeric fix
    };

    const [product] = await db
      .insert(productsTable)
      .values(data)
      .returning();

    res.status(201).json({
      ...product,
      price: Number(product.price),
    });
  } catch (err) {
    req.log.error({ err }, "Failed to create product");
    res.status(500).json({ error: "Internal server error" });
  }
});

// ✅ UPDATE product
router.put("/:id", async (req, res) => {
  try {
    const id = Number(req.params.id);

    if (!id || isNaN(id)) {
      return res.status(400).json({ error: "Invalid product ID" });
    }

    const data = {
      ...req.body,
      ...(req.body.price && { price: String(req.body.price) }),
    };

    const [product] = await db
      .update(productsTable)
      .set(data)
      .where(eq(productsTable.id, id))
      .returning();

    if (!product) {
      return res.status(404).json({ error: "Product not found" });
    }

    res.json({
      ...product,
      price: Number(product.price),
    });
  } catch (err) {
    req.log.error({ err }, "Failed to update product");
    res.status(500).json({ error: "Internal server error" });
  }
});

// ✅ DELETE product
router.delete("/:id", async (req, res) => {
  try {
    const id = Number(req.params.id);

    if (!id || isNaN(id)) {
      return res.status(400).json({ error: "Invalid product ID" });
    }

    await db.delete(productsTable).where(eq(productsTable.id, id));

    res.status(204).end();
  } catch (err) {
    req.log.error({ err }, "Failed to delete product");
    res.status(500).json({ error: "Internal server error" });
  }
});

export default router;