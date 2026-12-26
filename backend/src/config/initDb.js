import { ensureDatabase, testConnection } from "./db.js";
import { createUsersTable } from "../models/userModel.js";
import { createListingsTable } from "../models/listingModel.js";
import { createCommunityTables } from "../models/communityModel.js";
import bcrypt from "bcryptjs";
import pool from "./db.js";

export async function initDb() {
  await ensureDatabase();
  await testConnection();
  await createUsersTable();
  await createListingsTable();
  await createCommunityTables();
  await ensureConfiguredAdmin();
}


async function ensureConfiguredAdmin() {
  const loginId = process.env.ADMIN_LOGIN_ID;
  const email = process.env.ADMIN_EMAIL;
  const password = process.env.ADMIN_PASSWORD;
  if (!loginId || !email || !password) return;
  if (password.length < 8) {
    throw new Error("ADMIN_PASSWORD must contain at least 8 characters");
  }
  const passwordHash = await bcrypt.hash(password, 10);
  const existing = await pool.query("SELECT id FROM users WHERE email = $1", [email]);
  if (existing.rows.length) {
    await pool.query(
      "UPDATE users SET role = 'admin', password_hash = $1 WHERE email = $2",
      [passwordHash, email],
    );
    return;
  }
  await pool.query(
    "INSERT INTO users (name, email, password_hash, role) VALUES ($1, $2, $3, 'admin')",
    ["Share Hood Admin", email, passwordHash],
  );
}
