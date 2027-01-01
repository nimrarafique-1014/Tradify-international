import type { FastifyInstance, FastifyReply, FastifyRequest } from "fastify";
import {
  createInquiryRecord,
  deleteInquiryRecord,
  getInquiryById,
  listInquiryRecords,
  updateInquiryRecord,
} from "../../db/store.js";
import { requireAdmin } from "../../middleware/auth.js";
import {
  sendProjectInquiryEmails,
  sendProjectStatusUpdateEmails,
} from "../../lib/mailer.js";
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
        // 1. Persist in Admin Panel / DB first
        const created = await createInquiryRecord(parsed.data);

        // 2. Dispatch admin + client confirmation emails BEFORE returning (so WhatsApp opens after)
        const mailResults = await sendProjectInquiryEmails({
          id: created.id,
          ...parsed.data,
        });
        if (!mailResults.admin.sent && mailResults.admin.reason !== "EMAIL_NOT_CONFIGURED") {
          request.log.warn({ reason: mailResults.admin.reason }, "Project admin email not sent");
        }
        if (!mailResults.client.sent && mailResults.client.reason !== "EMAIL_NOT_CONFIGURED") {
          request.log.warn({ reason: mailResults.client.reason }, "Project client email not sent");
        }

        return reply.status(201).send({
          success: true,
          inquiry: created,
          emailSent: mailResults.admin.sent || mailResults.client.sent,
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
      const previous = await getInquiryById(params.data.id);
      if (!previous) {
        return reply.status(404).send({ error: "Inquiry not found." });
      }

      const updated = await updateInquiryRecord(params.data.id, body.data);
      if (!updated) {
        return reply.status(404).send({ error: "Inquiry not found." });
      }

      let statusEmailSent = false;
      if (body.data.status && body.data.status !== previous.status) {
        const mailResults = await sendProjectStatusUpdateEmails({
          id: updated.id,
          fullName: updated.fullName,
          email: updated.email,
          phone: updated.phone,
          service: updated.service,
          previousStatus: previous.status,
          newStatus: updated.status,
        });
        statusEmailSent = mailResults.client.sent || mailResults.admin.sent;
        if (!mailResults.client.sent && mailResults.client.reason !== "EMAIL_NOT_CONFIGURED") {
          request.log.warn({ reason: mailResults.client.reason }, "Project status client email not sent");
        }
        if (!mailResults.admin.sent && mailResults.admin.reason !== "EMAIL_NOT_CONFIGURED") {
          request.log.warn({ reason: mailResults.admin.reason }, "Project status admin email not sent");
        }
      }

      return reply.status(200).send({ inquiry: updated, statusEmailSent });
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
