import { Router, type IRouter } from "express";
import { db, productsTable } from "@workspace/db";
import { eq } from "drizzle-orm";

const router: IRouter = Router();

router.get("/products", async (req, res) => {
  try {
    const { category } = req.query;
    let products;
    if (category && typeof category === "string") {
      products = await db.select().from(productsTable).where(eq(productsTable.category, category));
    } else {
      products = await db.select().from(productsTable);
    }
    res.json(products.map(p => ({
      ...p,
      price: Number(p.price),
    })));
  } catch (err) {
    req.log.error({ err }, "Failed to list products");
    res.status(500).json({ error: "Internal server error" });
  }
});

router.get("/products/:id", async (req, res) => {
  try {
    const id = parseInt(req.params.id, 10);
    const [product] = await db.select().from(productsTable).where(eq(productsTable.id, id));
    if (!product) {
      res.status(404).json({ error: "Product not found" });
      return;
    }
    res.json({ ...product, price: Number(product.price) });
  } catch (err) {
    req.log.error({ err }, "Failed to get product");
    res.status(500).json({ error: "Internal server error" });
  }
});

router.post("/products", async (req, res) => {
  try {
    const { name, description, price, unit, category, imageUrl, inStock, featured } = req.body;
    const [product] = await db.insert(productsTable).values({
      name,
      description,
      price: String(price),
      unit,
      category,
      imageUrl: imageUrl || null,
      inStock: inStock ?? true,
      featured: featured ?? false,
    }).returning();
    res.status(201).json({ ...product, price: Number(product.price) });
  } catch (err) {
    req.log.error({ err }, "Failed to create product");
    res.status(500).json({ error: "Internal server error" });
  }
});

router.put("/products/:id", async (req, res) => {
  try {
    const id = parseInt(req.params.id, 10);
    const { name, description, price, unit, category, imageUrl, inStock, featured } = req.body;
    const [product] = await db.update(productsTable).set({
      name,
      description,
      price: String(price),
      unit,
      category,
      imageUrl: imageUrl || null,
      inStock,
      featured,
    }).where(eq(productsTable.id, id)).returning();
    if (!product) {
      res.status(404).json({ error: "Product not found" });
      return;
    }
    res.json({ ...product, price: Number(product.price) });
  } catch (err) {
    req.log.error({ err }, "Failed to update product");
    res.status(500).json({ error: "Internal server error" });
  }
});

router.delete("/products/:id", async (req, res) => {
  try {
    const id = parseInt(req.params.id, 10);
    await db.delete(productsTable).where(eq(productsTable.id, id));
    res.status(204).end();
  } catch (err) {
    req.log.error({ err }, "Failed to delete product");
    res.status(500).json({ error: "Internal server error" });
  }
});

export default router;
