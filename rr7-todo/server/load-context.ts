import type { PlatformProxy } from "wrangler";

export interface Env {
  DB: D1Database;
}

type Cloudflare = Omit<PlatformProxy<Env>, "dispose">;

declare module "react-router" {
  interface AppLoadContext {
    cloudflare: Cloudflare;
  }
}

type GetLoadContextArgs = {
  request: Request;
  context: { cloudflare: Cloudflare };
};

export const getLoadContext = ({ context }: GetLoadContextArgs) => {
  return context;
};
