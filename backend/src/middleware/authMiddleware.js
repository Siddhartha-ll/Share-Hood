
import { AppError } from "../utils/AppError.js";
import {
  COOKIE_NAME,
  verifyToken,
} from "../utils/token.js";

export function protect(req, res, next) {
  try {
    const token = req.cookies?.[COOKIE_NAME];

    if (!token) {
      throw new AppError("Authentication required", 401);
    }

    const decoded = verifyToken(token);
    req.userId = decoded.id;

    next();
  } catch (error) {
    if (error instanceof AppError) {
      return next(error);
    }

    next(new AppError("Invalid or expired session", 401));
  }
}
