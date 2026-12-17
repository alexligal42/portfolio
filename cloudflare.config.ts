import { bindings, defineConfig, defineWorker } from "cf/config";
import { createWorkersCacheConfig } from "@vinext/cloudflare/cache/config";

const workersCache = await createWorkersCacheConfig();

export default defineConfig({
  worker: defineWorker({
    ...workersCache,
    name: "alexligal-portfolio",
    entrypoint: "vinext/server/fetch-handler",
    compatibilityDate: "2026-12-15",
    assets: {
      htmlHandling: "none",
      notFoundHandling: "none",
      runWorkerFirst: ["/*", "!/_next/static/*", "!/*/_next/static/*"],
    },
    domains: ["alexligal.com.np", "www.alexligal.com.np"],
    env: {
      ...workersCache.env,
      VINEXT_KV_CACHE: bindings.kv({ id: "749dd04aae144a15a0d6a186b91d4110" }),
      ASSETS: bindings.assets(),
    },
    exports: workersCache.exports,
  }),
});
