import { createRestClient } from 'hono-typed-rest';
import app, { type AppType } from '../../server/index';

export const getServerClient = (env: any) => createRestClient<AppType>({
  fetch: async (input, init) => {
    if (input instanceof Request) {
        return app.fetch(input, env);
    }
    return app.request(input.toString(), init, env);
  },
  baseUrl: 'http://localhost' 
});
