import type { FastifyInstance } from "fastify";
import { env } from "../../config/env.js";
import { pool } from "../../db/index.js";
import { isUsingLocalStore } from "../../db/store.js";

export async function healthRoutes(app: FastifyInstance) {
  app.get("/api/health", async (_req, reply) => {
    let dbStatus: "connected" | "unavailable" | "local" | "not_configured" =
      "not_configured";

    if (env.isDatabaseConfigured) {
      try {
        await pool.query("SELECT 1");
        dbStatus = "connected";
      } catch {
        dbStatus = "unavailable";
      }
    } else if (isUsingLocalStore()) {
      dbStatus = "local";
    }

    return reply.status(200).send({
      status: "ok",
      service: "tradify-backend",
      database: dbStatus,
      cloudinary: env.isCloudinaryConfigured ? "configured" : "not_configured",
      timestamp: new Date().toISOString(),
    });
  });
}
