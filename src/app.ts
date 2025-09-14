import Fastify, { FastifyInstance } from "fastify";

export function buildApp(): FastifyInstance {
  const app = Fastify({ logger: true });

  app.get("/health", async () => {
    return {
      ok: true,
      env: process.env.NODE_ENV ?? "development",
      uptime: process.uptime(),
    };
  });

  app.get("/", async () => ({ message: "Hello from Node boilerplate" }));

  return app;
}
