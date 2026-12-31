import type { FastifyInstance, FastifyReply, FastifyRequest } from "fastify";
import {
  createInquiryRecord,
  deleteInquiryRecord,
  listInquiryRecords,
  updateInquiryRecord,
} from "../../db/store.js";
import { requireAdmin } from "../../middleware/auth.js";
import { sendProjectInquiryNotification } from "../../lib/mailer.js";
import {
  createInquirySchema,
  idParamSchema,
  listInquiriesQuerySchema,
  updateInquirySchema,
} from "./inquiries.schema.js";

async function listHandler(request: FastifyRequest, reply: FastifyReply) {
  if (!(await requireAdmin(request, reply))) return;

  const query = listInquiriesQuerySchema.safeParse(request.query);
  if (!query.success) {
    return reply.status(400).send({ error: "Invalid query parameters" });
  }

  try {
    const result = await listInquiryRecords(query.data);
    return reply.status(200).send(result);
  } catch (err) {
    request.log.error(err, "Failed to fetch inquiries");
    return reply.status(503).send({
      error: "Database unavailable. Check DATABASE_URL in backend/.env.",
    });
  }
}

export async function inquiriesRoutes(app: FastifyInstance) {
  app.post(
    "/api/inquiries",
    {
      config: {
        rateLimit: { max: 30, timeWindow: "1 minute" },
      },
    },
    async (request, reply) => {
      const parsed = createInquirySchema.safeParse(request.body);
      if (!parsed.success) {
        return reply.status(400).send({
          error: "Validation failed",
          details: parsed.error.flatten().fieldErrors,
        });
      }

      try {
        const created = await createInquiryRecord(parsed.data);
        void sendProjectInquiryNotification(parsed.data).then((result) => {
          if (!result.sent && result.reason !== "EMAIL_NOT_CONFIGURED") {
            request.log.warn({ reason: result.reason }, "Project inquiry email not sent");
          }
        });
        return reply.status(201).send({
          success: true,
          inquiry: created,
        });
      } catch (err) {
        request.log.error(err, "Failed to persist inquiry");
        return reply.status(503).send({
          error: "Database temporarily unavailable. You can still continue on WhatsApp.",
        });
      }
    }
  );

  app.get("/api/admin/inquiries", listHandler);
  app.get("/api/inquiries", listHandler);

  app.patch("/api/admin/inquiries/:id", async (request, reply) => {
    if (!(await requireAdmin(request, reply))) return;

    const params = idParamSchema.safeParse(request.params);
    const body = updateInquirySchema.safeParse(request.body);
    if (!params.success || !body.success) {
      return reply.status(400).send({ error: "Invalid update payload." });
    }

    try {
      const updated = await updateInquiryRecord(params.data.id, body.data);
      if (!updated) {
        return reply.status(404).send({ error: "Inquiry not found." });
      }
      return reply.status(200).send({ inquiry: updated });
    } catch (err) {
      request.log.error(err, "Failed to update inquiry");
      return reply.status(500).send({ error: "Failed to update inquiry." });
    }
  });

  app.delete("/api/admin/inquiries/:id", async (request, reply) => {
    if (!(await requireAdmin(request, reply))) return;

    const params = idParamSchema.safeParse(request.params);
    if (!params.success) {
      return reply.status(400).send({ error: "Invalid inquiry ID." });
    }

    try {
      const deleted = await deleteInquiryRecord(params.data.id);
      if (!deleted) {
        return reply.status(404).send({ error: "Inquiry not found." });
      }
      return reply.status(200).send({ success: true, id: params.data.id });
    } catch (err) {
      request.log.error(err, "Failed to delete inquiry");
      return reply.status(500).send({ error: "Failed to delete inquiry." });
    }
  });
}
