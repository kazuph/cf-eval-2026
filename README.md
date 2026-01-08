# Cloudflare Workers Eval 2026

モダンなWebフレームワークをCloudflare Workers上で動作させ、アーキテクチャとパフォーマンスを比較検証するためのリポジトリです。

## プロジェクト構成

### 1. [rr7-todo](./rr7-todo)
**React Router v7 + Hono**
*   **アーキテクチャ**: Hono をエントリーポイントとし、APIとSSRを同居させたモノリス構成。
*   **特徴**:
    *   `api.server.ts` による Worker 内部 RPC 通信（`app.request` 注入）。
    *   `esbuild` によるサーバーコードのバンドル。
    *   React Router v7 のファイルベースルーティングと `loader`/`action`。
*   **データ**: D1 + Drizzle ORM

### 2. [hono-todo](./hono-todo)
**Hono + Vite SSR**
*   **アーキテクチャ**: `vite-ssr-components` を用いた軽量SSR。
*   **特徴**:
    *   Cloudflare Workers の Assets Binding を活用した静的配信。
    *   `hono-typed-rest` による型安全なクライアントサイド API コール。
    *   Pages ではなく純粋な Workers として動作。
*   **データ**: D1 + Drizzle ORM

## 検証結果サマリ (2026-01-08)

| 項目 | RR7 + Hono | Hono + Vite SSR |
| :--- | :--- | :--- |
| **ビルドサイズ** | ~380KB | ~150KB |
| **開発体験** | 高機能、設定が複雑 | シンプル、軽量 |
| **適正** | 複雑なアプリ、SEO重視 | LP、小規模アプリ、API主体 |
