import Fastify from "fastify";
import cors from "@fastify/cors";
import helmet from "@fastify/helmet";
import rateLimit from "@fastify/rate-limit";
import { env } from "./config/env.js";
import { authRoutes } from "./modules/auth/auth.routes.js";
import { healthRoutes } from "./modules/health/health.routes.js";
import { inquiriesRoutes } from "./modules/inquiries/inquiries.routes.js";
import { enrollmentsRoutes } from "./modules/enrollments/enrollments.routes.js";
import { uploadsRoutes } from "./modules/uploads/uploads.routes.js";
import { subscribersRoutes } from "./modules/subscribers/subscribers.routes.js";

export async function buildApp() {
  const app = Fastify({
    logger: { level: env.LOG_LEVEL },
    trustProxy: true,
    bodyLimit: 256 * 1024, // 256KB max JSON payload
    connectionTimeout: 15_000,
    keepAliveTimeout: 10_000,
  });

  await app.register(helmet, {
    crossOriginResourcePolicy: { policy: "cross-origin" },
  });

  await app.register(cors, {
    origin: (origin, cb) => {
      // Allow server-to-server / curl / health checks with no Origin header
      if (!origin) return cb(null, true);
      const clean = origin.trim().replace(/\/+$/, "");
      if (env.allowedOrigins.includes(clean)) return cb(null, true);
      return cb(new Error("Origin not allowed by CORS"), false);
    },
    credentials: true,
    methods: ["GET", "POST", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization", "x-admin-key"],
  });

  await app.register(rateLimit, {
    max: 200,
    timeWindow: "1 minute",
  });

  app.setErrorHandler((error, _request, reply) => {
    const err = error as { statusCode?: number; message?: string };
    const statusCode = err.statusCode ?? 500;
    app.log.error(error);
    reply.status(statusCode).send({
      error:
        statusCode >= 500 && env.isProduction
          ? "Internal Server Error"
          : (err.message ?? "Request failed"),
    });
  });

  await app.register(healthRoutes);
  await app.register(authRoutes);
  await app.register(inquiriesRoutes);
  await app.register(enrollmentsRoutes);
  await app.register(uploadsRoutes);
  await app.register(subscribersRoutes);

  return app;
}
