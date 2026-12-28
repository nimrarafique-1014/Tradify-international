import { ensureDatabaseSchema, pool } from "./index.js";

async function main() {
  const ok = await ensureDatabaseSchema();
  if (!ok) {
    console.error("DATABASE_URL is not configured yet in backend/.env.");
    process.exit(1);
  }
  console.log("Database tables (inquiries, course_enrollments) are ready.");
}

main()
  .catch((err) => {
    console.error("Database initialization failed:", err);
    process.exit(1);
  })
  .finally(() => pool.end());
