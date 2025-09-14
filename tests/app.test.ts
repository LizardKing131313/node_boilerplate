import { describe, it, expect } from "vitest";

import { buildApp } from "../src/app.js";

describe("health endpoint", () => {
  it("returns ok: true", async () => {
    const app = buildApp();
    const res = await app.inject({ method: "GET", url: "/health" });
    expect(res.statusCode).toBe(200);
    const body = res.json() as { ok: boolean };
    expect(body.ok).toBe(true);
    await app.close();
  });
});
