# Hono + Vite SSR Todo App

Cloudflare Workers 上で動作する Hono + Vite SSR アプリケーションです。
`vite-ssr-components` を使用し、極めて軽量な構成を実現しています。

## アーキテクチャ

### 構成要素
*   **Frontend**: React + Hono JSX (SSR)
*   **Server**: Hono (Worker Entrypoint)
*   **Database**: Cloudflare D1 + Drizzle ORM
*   **Deployment**: Cloudflare Workers (Pure Workers, not Pages)

### ポイント
1.  **Pure Workers SSR**:
    Cloudflare Pages Functions ではなく、Workers の Assets Binding (`env.ASSETS`) を活用した SSR 構成です。
2.  **Typed REST**:
    クライアントサイド (`client.tsx`) から `hono-typed-rest` を使用して型安全に API を呼び出します。
3.  **Middleware for Assets**:
    `POST` リクエスト等のボディを消費しないよう、安全に静的ファイルを配信するミドルウェアを実装しています。

## 開発

```bash
npm run dev
# -> runs `vite` (with wrangler adapter)
```

## デプロイ

```bash
npm run build
# -> runs `vite build --mode client` && `vite build` (SSR)
npx wrangler deploy
```
