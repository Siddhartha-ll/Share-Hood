import "dotenv/config";
import express from "express";
import path from "node:path";
import cookieParser from "cookie-parser";
import cors from "cors";
import { UPLOAD_ROOT } from "./src/config/paths.js";
import { logger } from "./src/middleware/logger.js";
import { notFound } from "./src/middleware/notFound.js";
import { errorHandler } from "./src/middleware/errorHandler.js";
import { initDb } from "./src/config/initDb.js";
import authRoutes from "./src/routes/authRoutes.js";
import studentRoutes from "./src/routes/studentRoutes.js";
import listingRoutes from "./src/routes/listingRoutes.js";
import communityRoutes from "./src/routes/communityRoutes.js";
import profileRoutes from "./src/routes/profileRoutes.js";
import { protect } from "./src/middleware/authMiddleware.js";

const app = express();
app.use(cors({ origin: process.env.CLIENT_URL || "http://localhost:5173", credentials: true }));
app.use(express.json({ limit: "1mb" }));
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(logger);
app.use("/uploads", express.static(UPLOAD_ROOT, { maxAge: "7d", fallthrough: true }));
app.get("/api/health", (_req, res) => res.json({ status: "ok", message: "Share Hood API is healthy" }));
app.use("/api/auth", authRoutes);
app.use("/api/students", studentRoutes);
app.use("/api/listings", listingRoutes);
app.use("/api/community", communityRoutes);
app.use("/api/profile", protect, profileRoutes);
app.use(notFound);
app.use(errorHandler);
const PORT = process.env.PORT || 8000;
async function startServer() {
  try {
    await initDb();
    app.listen(PORT, () => console.log(`Share Hood API running on port ${PORT}`));
  } catch (error) {
    console.error("Failed to initialize Share Hood:", error);
    process.exit(1);
  }
}
startServer();
