import type { FastifyInstance } from "fastify";
import { z } from "zod";
import {
  clearSessionCookie,
  createSessionToken,
  getAuthenticatedAdmin,
  setSessionCookie,
  verifyAdminCredentials,
} from "../../middleware/auth.js";

const loginSchema = z.object({
  email: z.string().trim().email("Valid email is required"),
  password: z.string().min(1, "Password is required"),
});

export async function authRoutes(app: FastifyInstance) {
  app.post(
    "/api/admin/auth/login",
    {
      config: {
        rateLimit: {
          max: 8,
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
      if (!verifyAdminCredentials(email, password)) {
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
}
