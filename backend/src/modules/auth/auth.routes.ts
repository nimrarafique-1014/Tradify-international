import type { FastifyInstance } from "fastify";
import { z } from "zod";
import { env } from "../../config/env.js";
import { db, ensureDatabaseSchema, withDbRetry } from "../../db/index.js";
import { adminUsers } from "../../db/schema.js";
import {
  clearSessionCookie,
  createSessionToken,
  getAuthenticatedAdmin,
  hashPasswordScrypt,
  setSessionCookie,
  verifyAdminCredentialsWithDb,
} from "../../middleware/auth.js";

const loginSchema = z.object({
  email: z.string().trim().email("Valid email is required"),
  password: z.string().min(1, "Password is required"),
});

const changePasswordSchema = z.object({
  currentPassword: z.string().min(1, "Current password is required"),
  newPassword: z.string().min(8, "New password must be at least 8 characters").max(128),
});

export async function authRoutes(app: FastifyInstance) {
  app.post(
    "/api/admin/auth/login",
    {
      config: {
        rateLimit: {
          max: 10,
          timeWindow: "15 minutes",
        },
      },
    },
    async (request, reply) => {
      const parsed = loginSchema.safeParse(request.body);
      if (!parsed.success) {
        return reply.status(400).send({
          error: "Please enter a valid email and password.",
        });
      }

      const { email, password } = parsed.data;
      const ok = await verifyAdminCredentialsWithDb(email, password);
      if (!ok) {
        return reply.status(401).send({
          error: "Invalid email or password.",
        });
      }

      const normalizedEmail = email.trim().toLowerCase();
      const token = createSessionToken(normalizedEmail);
      setSessionCookie(reply, token);

      return reply.status(200).send({
        success: true,
        admin: { email: normalizedEmail },
        token,
      });
    }
  );

  app.post("/api/admin/auth/logout", async (_request, reply) => {
    clearSessionCookie(reply);
    return reply.status(200).send({ success: true });
  });

  app.get("/api/admin/auth/me", async (request, reply) => {
    const admin = getAuthenticatedAdmin(request);
    if (!admin) {
      return reply.status(401).send({ authenticated: false });
    }
    return reply.status(200).send({
      authenticated: true,
      admin,
    });
  });

  // Authenticated password change directly inside the Admin Panel (no email/OTP needed)
  app.post(
    "/api/admin/auth/change-password",
    {
      config: {
        rateLimit: {
          max: 8,
          timeWindow: "15 minutes",
        },
      },
    },
    async (request, reply) => {
      const admin = getAuthenticatedAdmin(request);
      if (!admin) {
        return reply.status(401).send({ error: "Unauthorized. Please sign in." });
      }

      const parsed = changePasswordSchema.safeParse(request.body);
      if (!parsed.success) {
        return reply.status(400).send({
          error: parsed.error.issues[0]?.message ?? "Invalid password details.",
        });
      }

      if (!env.isDatabaseConfigured) {
        return reply.status(503).send({ error: "Database unavailable." });
      }

      const ok = await verifyAdminCredentialsWithDb(admin.email, parsed.data.currentPassword);
      if (!ok) {
        return reply.status(400).send({ error: "Current password is incorrect." });
      }

      try {
        await ensureDatabaseSchema();
        const newHash = hashPasswordScrypt(parsed.data.newPassword);
        await withDbRetry(() =>
          db
            .insert(adminUsers)
            .values({
              email: admin.email.trim().toLowerCase(),
              passwordHash: newHash,
              updatedAt: new Date(),
            })
            .onConflictDoUpdate({
              target: adminUsers.email,
              set: { passwordHash: newHash, updatedAt: new Date() },
            })
        );

        return reply.status(200).send({
          success: true,
          message: "Password changed successfully.",
        });
      } catch (err) {
        request.log.error(err, "Change password failed");
        return reply.status(500).send({ error: "Unable to change password right now." });
      }
    }
  );
}
