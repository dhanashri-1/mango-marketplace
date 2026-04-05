import { Router, type IRouter } from "express";
import { db, ordersTable } from "@workspace/db";
import { eq, desc } from "drizzle-orm";

const router: IRouter = Router();

// ✅ GET all orders
router.get("/", async (req, res) => {
  try {
    const orders = await db
      .select()
      .from(ordersTable)
      .orderBy(desc(ordersTable.createdAt));

    res.json(
      orders.map((o) => ({
        ...o,
        totalAmount: Number(o.totalAmount),
      }))
    );
  } catch (err) {
    req.log.error({ err }, "Failed to list orders");
    res.status(500).json({ error: "Internal server error" });
  }
});

// ✅ CREATE order
router.post("/", async (req, res) => {
  try {
    const data = {
      ...req.body,
      totalAmount: String(req.body.totalAmount), // 🔥 important for drizzle numeric
      status: "pending",
    };

    const [order] = await db
      .insert(ordersTable)
      .values(data)
      .returning();

    res.status(201).json({
      ...order,
      totalAmount: Number(order.totalAmount),
    });
  } catch (err) {
    req.log.error({ err }, "Failed to create order");
    res.status(500).json({ error: "Internal server error" });
  }
});

// ✅ UPDATE order status
router.put("/:id", async (req, res) => {
  try {
    const id = Number(req.params.id);

    if (!id || isNaN(id)) {
      return res.status(400).json({ error: "Invalid order ID" });
    }

    const { status } = req.body;

    if (!status) {
      return res.status(400).json({ error: "Status is required" });
    }

    const [order] = await db
      .update(ordersTable)
      .set({ status })
      .where(eq(ordersTable.id, id))
      .returning();

    if (!order) {
      return res.status(404).json({ error: "Order not found" });
    }

    res.json({
      ...order,
      totalAmount: Number(order.totalAmount),
    });
  } catch (err) {
    req.log.error({ err }, "Failed to update order");
    res.status(500).json({ error: "Internal server error" });
  }
});

export default router;