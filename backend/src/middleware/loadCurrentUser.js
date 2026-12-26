import { findById } from "../models/userModel.js";
import { AppError } from "../utils/AppError.js";
export async function loadCurrentUser(req, _res, next) {
  const user = await findById(req.userId);
  if (!user) return next(new AppError("User not found", 404));
  req.user = user;
  return next();
}
