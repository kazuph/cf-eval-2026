# React Router v7 + Hono Todo App

Cloudflare Workers 上で動作する React Router v7 アプリケーションです。
Hono をサーバーフレームワークとして統合し、RPC パターンでデータを操作します。

## アーキテクチャ

### 構成要素
*   **Frontend**: React Router v7
*   **Server**: Hono (Worker Entrypoint)
*   **Database**: Cloudflare D1 + Drizzle ORM
*   **Deployment**: Cloudflare Workers (via `esbuild` bundling)

### ポイント
1.  **Internal RPC**:
    `app/routes/home.tsx` (Loader/Action) から `server/api.ts` (Hono API) を呼び出す際、`app.request` を直接使用することで、ネットワークリクエストを発生させずに Worker 内部で関数呼び出しとして処理します。
2.  **Custom Build**:
    React Router のビルド出力と Hono のサーバーコードを `esbuild` で結合し、単一の `worker.js` としてデプロイします。
3.  **Assets Handling**:
    Worker 内のミドルウェアで `env.ASSETS` をチェックし、静的ファイルを高速に配信します。

## 開発

```bash
npm run dev
# -> runs `react-router dev` (Vite)
```

## デプロイ

```bash
npm run build
# -> runs `react-router build` && `esbuild ...`
npx wrangler deploy
```
