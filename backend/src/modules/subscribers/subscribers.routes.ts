import type { FastifyInstance } from "fastify";
import { z } from "zod";
import { env } from "../../config/env.js";
import { db, ensureDatabaseSchema, withDbRetry } from "../../db/index.js";
import { subscribers } from "../../db/schema.js";
import { isUsingLocalStore } from "../../db/store.js";
import { sendSubscriberEmails } from "../../lib/mailer.js";

const subscribeSchema = z.object({
  email: z.string().trim().toLowerCase().email("Please enter a valid email address.").max(180),
  source: z.string().trim().max(40).optional().default("contact"),
});

export async function subscribersRoutes(app: FastifyInstance) {
  app.post(
    "/api/subscribers",
    {
      config: {
        rateLimit: { max: 20, timeWindow: "1 minute" },
      },
    },
    async (request, reply) => {
      const parsed = subscribeSchema.safeParse(request.body);
      if (!parsed.success) {
        return reply.status(400).send({
          error: parsed.error.issues[0]?.message ?? "Please enter a valid email address.",
        });
      }

      if (isUsingLocalStore() || !env.isDatabaseConfigured) {
        return reply.status(201).send({
          success: true,
          alreadySubscribed: false,
        });
      }

      try {
        await ensureDatabaseSchema();
        const inserted = await withDbRetry(() =>
          db
            .insert(subscribers)
            .values({
              email: parsed.data.email,
              source: parsed.data.source || "contact",
            })
            .onConflictDoNothing({ target: subscribers.email })
            .returning({ id: subscribers.id })
        );

        const alreadySubscribed = inserted.length === 0;
        let emailSent = false;
        if (!alreadySubscribed) {
          const mailResults = await sendSubscriberEmails(
            parsed.data.email,
            parsed.data.source || "contact"
          );
          emailSent = mailResults.subscriber.sent || mailResults.admin.sent;
          if (!mailResults.subscriber.sent && mailResults.subscriber.reason !== "EMAIL_NOT_CONFIGURED") {
            request.log.warn({ reason: mailResults.subscriber.reason }, "Subscriber welcome email not sent");
          }
          if (!mailResults.admin.sent && mailResults.admin.reason !== "EMAIL_NOT_CONFIGURED") {
            request.log.warn({ reason: mailResults.admin.reason }, "Subscriber admin email not sent");
          }
        }

        return reply.status(201).send({
          success: true,
          alreadySubscribed,
          emailSent,
        });
      } catch (err) {
        request.log.error(err, "Failed to persist subscriber");
        return reply.status(503).send({
          error: "Unable to subscribe right now. Please try again shortly.",
        });
      }
    }
  );
}
