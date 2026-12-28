import { env } from "./config/env.js";
import { buildApp } from "./app.js";
import { ensureDatabaseSchema, pool } from "./db/index.js";

async function start() {
  const app = await buildApp();

  if (env.isDatabaseConfigured) {
    try {
      await ensureDatabaseSchema();
      app.log.info("Database schema verified.");
    } catch (err) {
      app.log.warn(
        { err },
        "Database unreachable on startup; server will keep running and retry on requests."
      );
    }
  } else {
    app.log.warn(
      "DATABASE_URL is still a placeholder in backend/.env — add your PostgreSQL connection string to enable persistence."
    );
  }

  const shutdown = async () => {
    app.log.info("Shutting down server...");
    await app.close();
    await pool.end();
    process.exit(0);
  };

  process.on("SIGINT", shutdown);
  process.on("SIGTERM", shutdown);
  process.on("unhandledRejection", (reason) => {
    app.log.error({ reason }, "Unhandled promise rejection");
  });
  process.on("uncaughtException", (err) => {
    app.log.error({ err }, "Uncaught exception");
  });

  await app.listen({ port: env.PORT, host: env.HOST });
}

start().catch((err) => {
  console.error("Failed to start backend server:", err);
  process.exit(1);
});
