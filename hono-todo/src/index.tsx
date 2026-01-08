import { Hono } from 'hono'
import { Link, Script, ViteClient } from 'vite-ssr-components/hono'
import api from './api'

type Bindings = {
  DB: D1Database
}

const app = new Hono<{ Bindings: Bindings }>()

app.use('*', async (c, next) => {
  if (c.req.method !== 'GET' && c.req.method !== 'HEAD') {
    return await next()
  }
  // @ts-ignore
  if (c.env.ASSETS) {
    // @ts-ignore
    const res = await c.env.ASSETS.fetch(c.req.raw.clone())
    if (res.status < 400) {
      return res
    }
  }
  await next()
})

app.route('/api', api)

app.get('/', (c) => {
  return c.html(
    <html>
      <head>
        <meta charSet="utf-8" />
        <meta content="width=device-width, initial-scale=1" name="viewport" />
        <title>Hono SSR Todo</title>
        <script src="https://cdn.tailwindcss.com"></script>
        {import.meta.env.PROD ? (
          <script type="module" src="/client.js"></script>
        ) : (
          <>
            <ViteClient />
            <Script src="/src/client.tsx" />
          </>
        )}
      </head>
      <body>
        <div id="app"></div>
      </body>
    </html>
  )
})

export default app
