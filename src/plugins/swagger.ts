import swagger from "@fastify/swagger";
import swaggerUI from "@fastify/swagger-ui";
import fp from "fastify-plugin";

export default fp(async (app) => {
  await app.register(swagger, {
    openapi: {
      info: { title: "API", version: "0.1.0" },
    },
  });

  // В тестах не поднимаем UI — Vitest доволен, время тоже экономим
  if (process.env.NODE_ENV !== "test") {
    await app.register(swaggerUI, { routePrefix: "/docs", staticCSP: true });
  }
});
