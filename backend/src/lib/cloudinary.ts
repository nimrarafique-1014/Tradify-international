import crypto from "node:crypto";
import { env } from "../config/env.js";

export interface CloudinaryUploadResult {
  url: string;
  publicId: string;
  width: number;
  height: number;
  format: string;
  bytes: number;
}

export interface CloudinarySignaturePayload {
  cloudName: string;
  apiKey: string;
  timestamp: number;
  folder: string;
  signature: string;
  uploadUrl: string;
}

function sanitizeFolder(folder?: string): string {
  const base = (folder ?? env.CLOUDINARY_FOLDER ?? "tradify").trim();
  const cleaned = base.replace(/[^a-zA-Z0-9/_-]/g, "").replace(/^\/+|\/+$/g, "");
  return cleaned || "tradify";
}

function signParams(params: Record<string, string | number>): string {
  const serialized = Object.keys(params)
    .sort()
    .map((key) => `${key}=${params[key]}`)
    .join("&");
  return crypto
    .createHash("sha1")
    .update(`${serialized}${env.CLOUDINARY_API_SECRET}`, "utf8")
    .digest("hex");
}

export function createSignedUploadParams(folder?: string): CloudinarySignaturePayload {
  if (!env.isCloudinaryConfigured) {
    throw new Error("CLOUDINARY_NOT_CONFIGURED");
  }
  const safeFolder = sanitizeFolder(folder);
  const timestamp = Math.floor(Date.now() / 1000);
  const signature = signParams({ folder: safeFolder, timestamp });

  return {
    cloudName: env.CLOUDINARY_CLOUD_NAME,
    apiKey: env.CLOUDINARY_API_KEY,
    timestamp,
    folder: safeFolder,
    signature,
    uploadUrl: `https://api.cloudinary.com/v1_1/${encodeURIComponent(
      env.CLOUDINARY_CLOUD_NAME
    )}/image/upload`,
  };
}

export async function uploadDataUrlToCloudinary(
  dataUrl: string,
  folder?: string
): Promise<CloudinaryUploadResult> {
  if (!env.isCloudinaryConfigured) {
    throw new Error("CLOUDINARY_NOT_CONFIGURED");
  }

  const signed = createSignedUploadParams(folder);
  const body = new URLSearchParams({
    file: dataUrl,
    api_key: signed.apiKey,
    timestamp: String(signed.timestamp),
    folder: signed.folder,
    signature: signed.signature,
  });

  const res = await fetch(signed.uploadUrl, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body,
  });

  const json = (await res.json()) as {
    secure_url?: string;
    public_id?: string;
    width?: number;
    height?: number;
    format?: string;
    bytes?: number;
    error?: { message?: string };
  };

  if (!res.ok || !json.secure_url || !json.public_id) {
    throw new Error(json.error?.message ?? "Cloudinary upload failed");
  }

  return {
    url: json.secure_url,
    publicId: json.public_id,
    width: json.width ?? 0,
    height: json.height ?? 0,
    format: json.format ?? "",
    bytes: json.bytes ?? 0,
  };
}

export async function deleteCloudinaryAsset(publicId: string): Promise<boolean> {
  if (!env.isCloudinaryConfigured) {
    throw new Error("CLOUDINARY_NOT_CONFIGURED");
  }

  const timestamp = Math.floor(Date.now() / 1000);
  const signature = signParams({ public_id: publicId, timestamp });
  const destroyUrl = `https://api.cloudinary.com/v1_1/${encodeURIComponent(
    env.CLOUDINARY_CLOUD_NAME
  )}/image/destroy`;

  const body = new URLSearchParams({
    public_id: publicId,
    api_key: env.CLOUDINARY_API_KEY,
    timestamp: String(timestamp),
    signature,
  });

  const res = await fetch(destroyUrl, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body,
  });

  if (!res.ok) return false;
  const json = (await res.json()) as { result?: string };
  return json.result === "ok";
}
