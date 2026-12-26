import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import multer from "multer";
import { AppError } from "../utils/AppError.js";
import { UPLOAD_ROOT } from "../config/paths.js";

const IMAGE_TYPES = { "image/jpeg": ".jpg", "image/png": ".png", "image/webp": ".webp" };
function createImageUploader(folder, field, maxSize) {
  const directory = path.join(UPLOAD_ROOT, folder);
  fs.mkdirSync(directory, { recursive: true });
  return multer({
    storage: multer.diskStorage({
      destination: directory,
      filename: (_req, file, cb) => cb(null, `${crypto.randomUUID()}${IMAGE_TYPES[file.mimetype] || ".bin"}`),
    }),
    limits: { fileSize: maxSize, files: 1 },
    fileFilter: (_req, file, cb) => IMAGE_TYPES[file.mimetype]
      ? cb(null, true)
      : cb(new AppError("Only JPG, PNG and WEBP images are allowed", 400)),
  }).single(field);
}
export const uploadAvatar = createImageUploader("avatars", "avatar", 2 * 1024 * 1024);
export const uploadListingImage = createImageUploader("listings", "image", 5 * 1024 * 1024);
