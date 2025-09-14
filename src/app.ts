import Fastify, { type FastifyInstance } from "fastify";
import { serializerCompiler, validatorCompiler } from "fastify-type-provider-zod";

import metrics from "./plugins/metrics.js";
import security from "./plugins/security.js";
import swagger from "./plugins/swagger.js";
import { routes } from "./routes/index.js";

export function buildApp(): FastifyInstance {
  const app = Fastify({ logger: true });

  app.setValidatorCompiler(validatorCompiler);
  app.setSerializerCompiler(serializerCompiler);

  app.register(swagger);
  app.register(security);
  app.register(metrics);

  app.register(routes);

  return app;
}
