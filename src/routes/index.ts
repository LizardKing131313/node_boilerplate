import { ZodTypeProvider } from "fastify-type-provider-zod";
import { z } from "zod";

import type { FastifyInstance } from "fastify";

export async function routes(app: FastifyInstance) {
  const r = app.withTypeProvider<ZodTypeProvider>();

  r.get(
    "/health",
    {
      schema: {
        response: {
          200: z.object({
            ok: z.literal(true),
            env: z.string(),
            uptime: z.number(),
          }),
        },
        tags: ["system"],
        summary: "Health check",
      },
    },
    async () => ({
      ok: true as const,
      env: process.env.NODE_ENV ?? "development",
      uptime: process.uptime(),
    })
  );

  r.get(
    "/",
    {
      schema: {
        response: {
          200: z.object({
            message: z.string(),
          }),
        },
        tags: ["root"],
        summary: "Root endpoint",
      },
    },
    async () => ({ message: "Hello from Node boilerplate PRO" }) as const
  );
}
