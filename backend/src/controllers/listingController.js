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
  if (typeof title !== "string" || title.trim().length < 3 || title.trim().length > 150) {
    return "Title must be between 3 and 150 characters";
  }
  if (typeof description !== "string" || description.trim().length < 10) {
    return "Description must be at least 10 characters";
  }
  if (typeof category !== "string" || !category.trim() || category.trim().length > 100) {
    return "A valid category is required";
  }
  if (!["tool", "skill"].includes(listing_type)) {
    return "Listing type must be tool or skill";
  }
  return null;
}

function cleanListing(body) {
  return {
    title: body.title.trim(),
    description: body.description.trim(),
    category: body.category.trim(),
    listing_type: body.listing_type,
    location: typeof body.location === "string" ? body.location.trim() : "",
  };
}

async function ensureCanManage(req, listing) {
  if (!listing) throw new AppError("Listing not found", 404);
  const user = await findById(req.userId);
  const isOwner = Number(listing.owner_id) === Number(req.userId);
  const isAdmin = user?.role === "admin";
  if (!isOwner && !isAdmin) {
    throw new AppError("You can only change your own listings", 403);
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
  if (!listing) throw new AppError("Listing not found", 404);
  res.json({ listing });
}

export async function addListing(req, res) {
  const error = validateListing(req.body);
  if (error) throw new AppError(error, 400);
  const listing = await createListing(req.userId, cleanListing(req.body));
  res.status(201).json({ message: "Listing created successfully", listing });
}

export async function editListing(req, res) {
  const current = await getListingById(req.params.id);
  await ensureCanManage(req, current);
  const error = validateListing(req.body);
  if (error) throw new AppError(error, 400);
  const listing = await updateListing(req.params.id, cleanListing(req.body));
  res.json({ message: "Listing updated successfully", listing });
}

export async function removeListing(req, res) {
  const current = await getListingById(req.params.id);
  await ensureCanManage(req, current);
  await deleteListing(req.params.id);
  res.json({ message: "Listing deleted successfully" });
}
