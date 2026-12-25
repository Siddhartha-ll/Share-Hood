import { ensureDatabase, testConnection } from "./db.js";
import { createUsersTable } from "../models/userModel.js";
import { createListingsTable } from "../models/listingModel.js";
import { createCommunityTables } from "../models/communityModel.js";
import bcrypt from "bcryptjs";
import pool from "./db.js";

const ADMIN_LOGIN_ID = "admin";
const ADMIN_EMAIL = "admin@gmail.com";
const ADMIN_PASSWORD = "admin123";

export async function initDb() {
  await ensureDatabase();
  await testConnection();

  await createUsersTable();
  await createListingsTable();
  await createCommunityTables();

  await ensureConfiguredAdmin();
}

async function ensureConfiguredAdmin() {
  const passwordHash = await bcrypt.hash(ADMIN_PASSWORD, 10);

  const existing = await pool.query(
    "SELECT id FROM users WHERE email = $1",
    [ADMIN_EMAIL]
  );

  if (existing.rows.length > 0) {
    await pool.query(
      `UPDATE users
       SET role = 'admin', password_hash = $1
       WHERE email = $2`,
      [passwordHash, ADMIN_EMAIL]
    );

    console.log("Admin account configured successfully.");
    return;
  }

  await pool.query(
    `INSERT INTO users (name, email, password_hash, role)
     VALUES ($1, $2, $3, 'admin')`,
    ["Share Hood Admin", ADMIN_EMAIL, passwordHash]
  );

  console.log("Default admin account created successfully.");
}