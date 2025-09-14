import { buildApp } from "./app.js";
import { getEnv } from "./config/env.js";

async function main(): Promise<void> {
  const env = getEnv();
  const app = buildApp();

  const close = async () => {
    app.log.info("Shutting down...");
    await app.close();
    process.exit(0);
  };
  process.on("SIGINT", close);
  process.on("SIGTERM", close);

  try {
    await app.listen({ port: env.PORT, host: env.HOST });
    app.log.info(`Server listening on http://${env.HOST}:${env.PORT}`);
    app.log.info("Docs: /docs  |  Metrics: /metrics");
  } catch (err) {
    app.log.error(err);
    process.exit(1);
  }
}

void main();
