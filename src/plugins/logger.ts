import Fastify from "fastify";
import pino from "pino";

// noinspection JSUnusedGlobalSymbols
export function buildApp() {
  const logger = pino({
    level: process.env.NODE_ENV === "production" ? "info" : "debug",
    transport: process.env.NODE_ENV === "production" ? undefined : { target: "pino-pretty" },
  });

  return Fastify({ logger });
}
