import { Hono } from "hono";
import { createRequestHandler } from "react-router";
// @ts-ignore - ビルド時に解決される
import * as build from "../build/server/index.js";
import { getLoadContext, type Env } from "./load-context";
import apiRoutes from "./api";

const app = new Hono<{ Bindings: Env }>();

// 静的アセット配信ミドルウェア (Workersの場合必須)
// GET/HEAD リクエストのみ Assets Binding に問い合わせる
app.use("*", async (c, next) => {
  if (c.req.method !== 'GET' && c.req.method !== 'HEAD') {
    return await next();
  }
  // @ts-ignore
  if (c.env.ASSETS) {
    // @ts-ignore
    const res = await c.env.ASSETS.fetch(c.req.raw.clone());
    if (res.status < 400) {
      return res;
    }
  }
  await next();
});

// Hono APIルート定義
// apiRoutesはすでにHonoインスタンスなのでrouteでマウント
const routes = app.route("/api", apiRoutes);
export type AppType = typeof routes;

// React Router ハンドラ
app.all("*", async (c) => {
  const requestHandler = createRequestHandler(build);
  const loadContext = getLoadContext({
    request: c.req.raw,
    context: {
      cloudflare: {
        env: c.env,
        cf: c.req.raw.cf as any,
        ctx: c.executionCtx,
        caches: caches as any,
      },
    },
  });
  return await requestHandler(c.req.raw, loadContext);
});

export default app;
