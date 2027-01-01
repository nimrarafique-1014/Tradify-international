import type { FastifyInstance, FastifyReply, FastifyRequest } from "fastify";
import { z } from "zod";
import { ENROLLMENT_STATUSES } from "../../db/schema.js";
import {
  createEnrollmentRecord,
  deleteEnrollmentRecord,
  getEnrollmentById,
  listEnrollmentRecords,
  updateEnrollmentRecord,
} from "../../db/store.js";
import { requireAdmin } from "../../middleware/auth.js";
import {
  sendCourseEnrollmentEmails,
  sendCourseStatusUpdateEmails,
} from "../../lib/mailer.js";

const createEnrollmentSchema = z.object({
  fullName: z.string().trim().min(2, "Full name is required").max(120),
  email: z.string().trim().email("Valid email is required").max(180),
  phone: z.string().trim().min(7, "Phone / WhatsApp number is required").max(40),
  courseTitle: z.string().trim().min(2, "Please select a course").max(140),
  mode: z.enum(["On-Campus", "Live Online"]),
  background: z.string().trim().max(1200).optional().or(z.literal("")),
});

const listEnrollmentsQuerySchema = z.object({
  q: z.string().trim().max(100).optional(),
  status: z.enum(ENROLLMENT_STATUSES).optional(),
  limit: z.coerce.number().int().min(1).max(200).default(100),
});

const updateEnrollmentSchema = z.object({
  status: z.enum(ENROLLMENT_STATUSES).optional(),
  notes: z.string().trim().max(2000).optional().nullable(),
});

const idParamSchema = z.object({
  id: z.coerce.number().int().positive(),
});

async function listHandler(request: FastifyRequest, reply: FastifyReply) {
  if (!(await requireAdmin(request, reply))) return;

  const query = listEnrollmentsQuerySchema.safeParse(request.query);
  if (!query.success) {
    return reply.status(400).send({ error: "Invalid query parameters" });
  }

  try {
    const result = await listEnrollmentRecords(query.data);
    return reply.status(200).send(result);
  } catch (err) {
    request.log.error(err, "Failed to fetch enrollments");
    return reply.status(503).send({
      error: "Database unavailable. Check DATABASE_URL in backend/.env.",
    });
  }
}

export async function enrollmentsRoutes(app: FastifyInstance) {
  app.post(
    "/api/enrollments",
    {
      config: {
        rateLimit: { max: 30, timeWindow: "1 minute" },
      },
    },
    async (request, reply) => {
      const parsed = createEnrollmentSchema.safeParse(request.body);
      if (!parsed.success) {
        return reply.status(400).send({
          error: "Validation failed",
          details: parsed.error.flatten().fieldErrors,
        });
      }

      try {
        // 1. Persist in Admin Panel / DB first
        const created = await createEnrollmentRecord(parsed.data);

        // 2. Dispatch admin + student confirmation emails BEFORE returning (so WhatsApp opens after)
        const mailResults = await sendCourseEnrollmentEmails({
          id: created.id,
          ...parsed.data,
        });
        if (!mailResults.admin.sent && mailResults.admin.reason !== "EMAIL_NOT_CONFIGURED") {
          request.log.warn({ reason: mailResults.admin.reason }, "Course admin email not sent");
        }
        if (!mailResults.student.sent && mailResults.student.reason !== "EMAIL_NOT_CONFIGURED") {
          request.log.warn({ reason: mailResults.student.reason }, "Course student email not sent");
        }

        return reply.status(201).send({
          success: true,
          enrollment: created,
          emailSent: mailResults.admin.sent || mailResults.student.sent,
        });
      } catch (err) {
        request.log.error(err, "Failed to persist course enrollment");
        return reply.status(503).send({
          error: "Database temporarily unavailable. Please continue on WhatsApp.",
        });
      }
    }
  );

  app.get("/api/admin/enrollments", listHandler);
  app.get("/api/enrollments", listHandler);

  app.patch("/api/admin/enrollments/:id", async (request, reply) => {
    if (!(await requireAdmin(request, reply))) return;

    const params = idParamSchema.safeParse(request.params);
    const body = updateEnrollmentSchema.safeParse(request.body);
    if (!params.success || !body.success) {
      return reply.status(400).send({ error: "Invalid update payload." });
    }

    try {
      const previous = await getEnrollmentById(params.data.id);
      if (!previous) {
        return reply.status(404).send({ error: "Course query not found." });
      }

      const updated = await updateEnrollmentRecord(params.data.id, body.data);
      if (!updated) {
        return reply.status(404).send({ error: "Course query not found." });
      }

      let statusEmailSent = false;
      if (body.data.status && body.data.status !== previous.status) {
        const mailResults = await sendCourseStatusUpdateEmails({
          id: updated.id,
          fullName: updated.fullName,
          email: updated.email,
          phone: updated.phone,
          courseTitle: updated.courseTitle,
          mode: updated.mode,
          previousStatus: previous.status,
          newStatus: updated.status,
        });
        statusEmailSent = mailResults.student.sent || mailResults.admin.sent;
        if (!mailResults.student.sent && mailResults.student.reason !== "EMAIL_NOT_CONFIGURED") {
          request.log.warn({ reason: mailResults.student.reason }, "Course status student email not sent");
        }
        if (!mailResults.admin.sent && mailResults.admin.reason !== "EMAIL_NOT_CONFIGURED") {
          request.log.warn({ reason: mailResults.admin.reason }, "Course status admin email not sent");
        }
      }

      return reply.status(200).send({ enrollment: updated, statusEmailSent });
    } catch (err) {
      request.log.error(err, "Failed to update enrollment");
      return reply.status(500).send({ error: "Failed to update course query." });
    }
  });

  app.delete("/api/admin/enrollments/:id", async (request, reply) => {
    if (!(await requireAdmin(request, reply))) return;

    const params = idParamSchema.safeParse(request.params);
    if (!params.success) {
      return reply.status(400).send({ error: "Invalid enrollment ID." });
    }

    try {
      const deleted = await deleteEnrollmentRecord(params.data.id);
      if (!deleted) {
        return reply.status(404).send({ error: "Course query not found." });
      }
      return reply.status(200).send({ success: true, id: params.data.id });
    } catch (err) {
      request.log.error(err, "Failed to delete enrollment");
      return reply.status(500).send({ error: "Failed to delete course query." });
    }
  });
}
