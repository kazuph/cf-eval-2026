import { Hono } from 'hono'
import { drizzle } from 'drizzle-orm/d1'
import { todos } from './db/schema'
import { eq, desc } from 'drizzle-orm'

type Bindings = {
  DB: D1Database
}

const api = new Hono<{ Bindings: Bindings }>()
  .get('/todos', async (c) => {
    const db = drizzle(c.env.DB)
    const result = await db.select().from(todos).orderBy(desc(todos.createdAt))
    return c.json(result)
  })
  .post('/todos', async (c) => {
    const db = drizzle(c.env.DB)
    const { title } = await c.req.json<{title: string}>()
    const result = await db.insert(todos).values({ title }).returning()
    return c.json(result[0])
  })
  .put('/todos/:id', async (c) => {
    const db = drizzle(c.env.DB)
    const id = Number(c.req.param('id'))
    const { completed } = await c.req.json<{completed: number}>()
    const result = await db.update(todos).set({ completed }).where(eq(todos.id, id)).returning()
    return c.json(result[0])
  })
  .delete('/todos/:id', async (c) => {
    const db = drizzle(c.env.DB)
    const id = Number(c.req.param('id'))
    await db.delete(todos).where(eq(todos.id, id))
    return c.json({ success: true })
  })

export default api
export type AppType = typeof api
