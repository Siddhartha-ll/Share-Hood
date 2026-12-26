import { findById } from "../models/userModel.js";
import { AppError } from "../utils/AppError.js";
export async function requireAvatar(req, _res, next) {
  const user = await findById(req.userId);
  if (!user) return next(new AppError("User not found", 404));
  if (user.role === "user" && !user.avatar_path) return next(new AppError("Upload a profile picture before using Share Hood features", 403));
  return next();
}
