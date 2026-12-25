import pool from "../config/db.js";

export async function createCommunityTables() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS favorites (
      id SERIAL PRIMARY KEY,
      user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      listing_id INTEGER NOT NULL REFERENCES listings(id) ON DELETE CASCADE,
      created_at TIMESTAMP NOT NULL DEFAULT NOW(),
      UNIQUE (user_id, listing_id)
    )
  `);
  await pool.query(`
    CREATE TABLE IF NOT EXISTS listing_requests (
      id SERIAL PRIMARY KEY,
      listing_id INTEGER NOT NULL REFERENCES listings(id) ON DELETE CASCADE,
      requester_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      owner_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      message TEXT NOT NULL,
      status VARCHAR(20) NOT NULL DEFAULT 'pending'
        CHECK (status IN ('pending', 'accepted', 'declined')),
      created_at TIMESTAMP NOT NULL DEFAULT NOW(),
      updated_at TIMESTAMP NOT NULL DEFAULT NOW(),
      UNIQUE (listing_id, requester_id)
    )
  `);
}

const requestFields = `r.id, r.listing_id, r.requester_id, r.owner_id, r.message,
  r.status, r.created_at, r.updated_at, l.title AS listing_title,
  l.listing_type, requester.name AS requester_name, owner.name AS owner_name`;

export async function getFavorites(userId) {
  const result = await pool.query(`
    SELECT l.*, u.name AS owner_name
    FROM favorites f JOIN listings l ON l.id = f.listing_id
    JOIN users u ON u.id = l.owner_id
    WHERE f.user_id = $1 ORDER BY f.created_at DESC
  `, [userId]);
  return result.rows;
}

export async function addFavorite(userId, listingId) {
  const result = await pool.query(`
    INSERT INTO favorites (user_id, listing_id) VALUES ($1, $2)
    ON CONFLICT (user_id, listing_id) DO NOTHING RETURNING id
  `, [userId, listingId]);
  return result.rows[0];
}

export async function removeFavorite(userId, listingId) {
  await pool.query("DELETE FROM favorites WHERE user_id = $1 AND listing_id = $2", [userId, listingId]);
}

export async function createRequest(listing, requesterId, message) {
  const result = await pool.query(`
    INSERT INTO listing_requests (listing_id, requester_id, owner_id, message)
    VALUES ($1, $2, $3, $4) RETURNING *
  `, [listing.id, requesterId, listing.owner_id, message]);
  return result.rows[0];
}

export async function getRequests(userId) {
  const result = await pool.query(`
    SELECT ${requestFields} FROM listing_requests r
    JOIN listings l ON l.id = r.listing_id
    JOIN users requester ON requester.id = r.requester_id
    JOIN users owner ON owner.id = r.owner_id
    WHERE r.requester_id = $1 OR r.owner_id = $1
    ORDER BY r.created_at DESC
  `, [userId]);
  return result.rows;
}

export async function findRequest(id) {
  const result = await pool.query("SELECT * FROM listing_requests WHERE id = $1", [id]);
  return result.rows[0];
}

export async function updateRequestStatus(id, status) {
  const result = await pool.query(`
    UPDATE listing_requests SET status = $1, updated_at = NOW()
    WHERE id = $2 AND status = 'pending' RETURNING *
  `, [status, id]);
  return result.rows[0];
}
