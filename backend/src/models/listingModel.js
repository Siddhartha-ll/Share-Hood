
import pool from "../config/db.js";

export async function createListingsTable() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS listings (
      id SERIAL PRIMARY KEY,
      owner_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      title VARCHAR(150) NOT NULL,
      description TEXT NOT NULL,
      category VARCHAR(100) NOT NULL,
      listing_type VARCHAR(10) NOT NULL
        CHECK (listing_type IN ('tool', 'skill')),
      location VARCHAR(150),
      image_path TEXT,
      created_at TIMESTAMP NOT NULL DEFAULT NOW(),
      updated_at TIMESTAMP NOT NULL DEFAULT NOW()
    )
  `);

  await pool.query(`
    ALTER TABLE listings
    ADD COLUMN IF NOT EXISTS image_path TEXT
  `);
}

const listingColumns = `
  l.id,
  l.owner_id,
  l.title,
  l.description,
  l.category,
  l.listing_type,
  l.location,
  l.image_path,
  l.created_at,
  l.updated_at,
  u.name AS owner_name
`;

export async function getAllListings() {
  const result = await pool.query(`
    SELECT ${listingColumns}
    FROM listings l
    JOIN users u ON u.id = l.owner_id
    ORDER BY l.created_at DESC
  `);

  return result.rows;
}

export async function getListingById(id) {
  const result = await pool.query(
    `
      SELECT ${listingColumns}
      FROM listings l
      JOIN users u ON u.id = l.owner_id
      WHERE l.id = $1
    `,
    [id]
  );

  return result.rows[0];
}

export async function getListingsByOwner(ownerId) {
  const result = await pool.query(
    `
      SELECT ${listingColumns}
      FROM listings l
      JOIN users u ON u.id = l.owner_id
      WHERE l.owner_id = $1
      ORDER BY l.created_at DESC
    `,
    [ownerId]
  );

  return result.rows;
}

export async function createListing(ownerId, listing) {
  const {
    title,
    description,
    category,
    listing_type,
    location,
    image_path,
  } = listing;

  const result = await pool.query(
    `
      INSERT INTO listings (
        owner_id,
        title,
        description,
        category,
        listing_type,
        location,
        image_path
      )
      VALUES ($1, $2, $3, $4, $5, $6, $7)
      RETURNING
        id,
        owner_id,
        title,
        description,
        category,
        listing_type,
        location,
        image_path,
        created_at,
        updated_at
    `,
    [
      ownerId,
      title,
      description,
      category,
      listing_type,
      location || null,
      image_path || null,
    ]
  );

  return result.rows[0];
}

export async function updateListing(id, listing) {
  const {
    title,
    description,
    category,
    listing_type,
    location,
    image_path,
  } = listing;

  const result = await pool.query(
    `
      UPDATE listings
      SET
        title = $1,
        description = $2,
        category = $3,
        listing_type = $4,
        location = $5,
        image_path = $6,
        updated_at = NOW()
      WHERE id = $7
      RETURNING
        id,
        owner_id,
        title,
        description,
        category,
        listing_type,
        location,
        image_path,
        created_at,
        updated_at
    `,
    [
      title,
      description,
      category,
      listing_type,
      location || null,
      image_path || null,
      id,
    ]
  );

  return result.rows[0];
}

export async function deleteListing(id) {
  const result = await pool.query(
    `
      DELETE FROM listings
      WHERE id = $1
      RETURNING id
    `,
    [id]
  );

  return result.rows[0];
}
