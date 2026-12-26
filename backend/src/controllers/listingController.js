
import fs from "node:fs/promises";
import path from "node:path";

import { AppError } from "../utils/AppError.js";
import { findById } from "../models/userModel.js";

import {
  getAllListings,
  getListingById,
  getListingsByOwner,
  createListing,
  updateListing,
  deleteListing,
} from "../models/listingModel.js";

function validateListing(body) {
  const { title, description, category, listing_type } = body ?? {};

  if (
    typeof title !== "string" ||
    title.trim().length < 3 ||
    title.trim().length > 150
  ) {
    return "Title must be between 3 and 150 characters";
  }

  if (
    typeof description !== "string" ||
    description.trim().length < 10
  ) {
    return "Description must be at least 10 characters";
  }

  if (
    typeof category !== "string" ||
    !category.trim() ||
    category.trim().length > 100
  ) {
    return "A valid category is required";
  }

  if (!["tool", "skill"].includes(listing_type)) {
    return "Listing type must be tool or skill";
  }

  return null;
}

function cleanListing(body, imagePath = null) {
  return {
    title: body.title.trim(),
    description: body.description.trim(),
    category: body.category.trim(),
    listing_type: body.listing_type,
    location:
      typeof body.location === "string"
        ? body.location.trim()
        : "",
    image_path: imagePath,
  };
}

async function removeImage(imagePath) {
  if (!imagePath) return;

  const filename = path.basename(imagePath);
  const filePath = path.resolve("uploads/listings", filename);

  await fs.unlink(filePath).catch((error) => {
    if (error.code !== "ENOENT") {
      throw error;
    }
  });
}

async function ensureCanManage(req, listing) {
  if (!listing) {
    throw new AppError("Listing not found", 404);
  }

  const user = await findById(req.userId);

  const isOwner = Number(listing.owner_id) === Number(req.userId);
  const isAdmin = user?.role === "admin";

  if (!isOwner && !isAdmin) {
    throw new AppError(
      "You can only change your own listings",
      403
    );
  }
}

export async function listListings(req, res) {
  const listings = await getAllListings();
  res.json({ listings });
}

export async function listMyListings(req, res) {
  const listings = await getListingsByOwner(req.userId);
  res.json({ listings });
}

export async function getListing(req, res) {
  const listing = await getListingById(req.params.id);

  if (!listing) {
    throw new AppError("Listing not found", 404);
  }

  res.json({ listing });
}

export async function addListing(req, res) {
  try {
    const error = validateListing(req.body);

    if (error) {
      throw new AppError(error, 400);
    }

    const imagePath = req.file
      ? `/uploads/listings/${req.file.filename}`
      : null;

    const listing = await createListing(
      req.userId,
      cleanListing(req.body, imagePath)
    );

    res.status(201).json({
      message: "Listing created successfully",
      listing,
    });
  } catch (error) {
    if (req.file) {
      await removeImage(req.file.filename).catch(() => {});
    }

    throw error;
  }
}

export async function editListing(req, res) {
  const current = await getListingById(req.params.id);

  await ensureCanManage(req, current);

  const error = validateListing(req.body);

  if (error) {
    if (req.file) {
      await removeImage(req.file.filename).catch(() => {});
    }

    throw new AppError(error, 400);
  }

  const shouldRemoveImage = req.body.remove_image === "true";

  const imagePath = req.file
    ? `/uploads/listings/${req.file.filename}`
    : shouldRemoveImage
      ? null
      : current.image_path;

  let listing;

  try {
    listing = await updateListing(
      req.params.id,
      cleanListing(req.body, imagePath)
    );
  } catch (error) {
    if (req.file) {
      await removeImage(req.file.filename).catch(() => {});
    }

    throw error;
  }

  if (!listing) {
    if (req.file) {
      await removeImage(req.file.filename).catch(() => {});
    }

    throw new AppError("Listing not found", 404);
  }

  // The database update succeeded. It is now safe to remove
  // the previous image if it was replaced or removed.
  if (
    current.image_path &&
    (req.file || shouldRemoveImage)
  ) {
    await removeImage(current.image_path).catch((error) => {
      console.error("Unable to remove old listing image:", error);
    });
  }

  res.json({
    message: "Listing updated successfully",
    listing,
  });
}

export async function removeListing(req, res) {
  const current = await getListingById(req.params.id);

  await ensureCanManage(req, current);

  await deleteListing(req.params.id);

  if (current.image_path) {
    await removeImage(current.image_path).catch((error) => {
      console.error("Unable to remove listing image:", error);
    });
  }

  res.json({
    message: "Listing deleted successfully",
  });
}
