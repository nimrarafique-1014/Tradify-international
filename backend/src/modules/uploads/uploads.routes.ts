import type { FastifyInstance } from "fastify";
import { z } from "zod";
import { env } from "../../config/env.js";
import {
  createSignedUploadParams,
  deleteCloudinaryAsset,
  uploadDataUrlToCloudinary,
} from "../../lib/cloudinary.js";
import { requireAdmin } from "../../middleware/auth.js";

const signatureQuerySchema = z.object({
  folder: z.string().trim().max(80).optional(),
});

const uploadImageSchema = z.object({
  dataUrl: z
    .string()
    .regex(
      /^data:image\/(png|jpe?g|webp|gif|avif);base64,[A-Za-z0-9+/=]+$/,
      "Only PNG, JPG, WEBP, GIF, or AVIF image data URLs are allowed."
    ),
  folder: z.string().trim().max(80).optional(),
});

const deleteAssetSchema = z.object({
  publicId: z.string().trim().min(1).max(200),
});

export async function uploadsRoutes(app: FastifyInstance) {
  app.get("/api/admin/uploads/status", async (request, reply) => {
    if (!(await requireAdmin(request, reply))) return;
    return reply.status(200).send({
      configured: env.isCloudinaryConfigured,
      folder: env.CLOUDINARY_FOLDER,
    });
  });

  app.get("/api/admin/uploads/signature", async (request, reply) => {
    if (!(await requireAdmin(request, reply))) return;
    if (!env.isCloudinaryConfigured) {
      return reply.status(503).send({
        error: "Cloudinary is not configured yet. Add credentials in backend/.env.",
        code: "CLOUDINARY_NOT_CONFIGURED",
      });
    }

    const query = signatureQuerySchema.safeParse(request.query);
    if (!query.success) {
      return reply.status(400).send({ error: "Invalid folder parameter." });
    }

    const signed = createSignedUploadParams(query.data.folder);
    return reply.status(200).send(signed);
  });

  app.post(
    "/api/admin/uploads/image",
    {
      bodyLimit: 8 * 1024 * 1024, // 8MB for base64 image (~5.5MB binary)
      config: {
        rateLimit: { max: 20, timeWindow: "1 minute" },
      },
    },
    async (request, reply) => {
      if (!(await requireAdmin(request, reply))) return;
      if (!env.isCloudinaryConfigured) {
        return reply.status(503).send({
          error: "Cloudinary is not configured yet. Add credentials in backend/.env.",
          code: "CLOUDINARY_NOT_CONFIGURED",
        });
      }

      const parsed = uploadImageSchema.safeParse(request.body);
      if (!parsed.success) {
        return reply.status(400).send({
          error: parsed.error.issues[0]?.message ?? "Invalid image payload.",
        });
      }

      try {
        const asset = await uploadDataUrlToCloudinary(
          parsed.data.dataUrl,
          parsed.data.folder
        );
        return reply.status(201).send({ success: true, asset });
      } catch (err) {
        request.log.error(err, "Cloudinary upload failed");
        return reply.status(502).send({ error: "Failed to upload image to Cloudinary." });
      }
    }
  );

  app.delete("/api/admin/uploads", async (request, reply) => {
    if (!(await requireAdmin(request, reply))) return;
    if (!env.isCloudinaryConfigured) {
      return reply.status(503).send({
        error: "Cloudinary is not configured yet.",
        code: "CLOUDINARY_NOT_CONFIGURED",
      });
    }

    const parsed = deleteAssetSchema.safeParse(request.body);
    if (!parsed.success) {
      return reply.status(400).send({ error: "Invalid publicId." });
    }

    try {
      const deleted = await deleteCloudinaryAsset(parsed.data.publicId);
      return reply.status(200).send({ success: deleted });
    } catch (err) {
      request.log.error(err, "Cloudinary delete failed");
      return reply.status(502).send({ error: "Failed to delete asset from Cloudinary." });
    }
  });
}
