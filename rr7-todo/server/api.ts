import { Hono } from "hono";
import { drizzle } from "drizzle-orm/d1";
import { todos } from "../app/db/schema";
import { eq, desc } from "drizzle-orm";
import type { Env } from "./load-context";

const app = new Hono<{ Bindings: Env }>()
  .get("/todos", async (c) => {
    const db = drizzle(c.env.DB);
    const result = await db.select().from(todos).orderBy(desc(todos.createdAt));
    return c.json({ todos: result });
  })
  .post("/todos", async (c) => {
    const db = drizzle(c.env.DB);
    const { title } = await c.req.json<{ title: string }>();
    if (!title) return c.json({ error: "Title is required" }, 400);
    const result = await db.insert(todos).values({ title }).returning();
    return c.json(result[0]);
  })
  .put("/todos/:id", async (c) => {
    const db = drizzle(c.env.DB);
    const id = Number(c.req.param("id"));
    const { completed } = await c.req.json<{ completed: number }>();
    await db.update(todos).set({ completed }).where(eq(todos.id, id));
    return c.json({ success: true });
  })
  .delete("/todos/:id", async (c) => {
    const db = drizzle(c.env.DB);
    const id = Number(c.req.param("id"));
    await db.delete(todos).where(eq(todos.id, id));
    return c.json({ success: true });
  });

export default app;
