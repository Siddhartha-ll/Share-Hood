import { AppError } from "../utils/AppError.js";
import { getListingById } from "../models/listingModel.js";
import {
  getFavorites, addFavorite, removeFavorite,
  createRequest, getRequests, findRequest, updateRequestStatus,
} from "../models/communityModel.js";

export async function listFavorites(req, res) {
  res.json({ favorites: await getFavorites(req.userId) });
}

export async function saveFavorite(req, res) {
  const listing = await getListingById(req.params.listingId);
  if (!listing) throw new AppError("Listing not found", 404);
  if (Number(listing.owner_id) === Number(req.userId)) throw new AppError("You cannot favourite your own listing", 400);
  await addFavorite(req.userId, listing.id);
  res.status(201).json({ message: "Added to favorites" });
}

export async function deleteFavorite(req, res) {
  await removeFavorite(req.userId, req.params.listingId);
  res.json({ message: "Removed from favorites" });
}

export async function sendRequest(req, res) {
  const listing = await getListingById(req.params.listingId);
  if (!listing) throw new AppError("Listing not found", 404);
  if (Number(listing.owner_id) === Number(req.userId)) throw new AppError("You cannot request your own listing", 400);
  const message = typeof req.body?.message === "string" ? req.body.message.trim() : "";
  if (message.length < 5 || message.length > 1000) throw new AppError("Please enter a message between 5 and 1000 characters", 400);
  try {
    const request = await createRequest(listing, req.userId, message);
    res.status(201).json({ message: "Request sent successfully", request });
  } catch (error) {
    if (error.code === "23505") throw new AppError("You have already sent a request for this listing", 409);
    throw error;
  }
}

export async function listRequests(req, res) {
  res.json({ requests: await getRequests(req.userId) });
}

export async function respondToRequest(req, res) {
  const request = await findRequest(req.params.id);
  if (!request) throw new AppError("Request not found", 404);
  if (Number(request.owner_id) !== Number(req.userId)) throw new AppError("Only the listing owner can respond", 403);
  if (!['accepted', 'declined'].includes(req.body?.status)) throw new AppError("Choose accept or decline", 400);
  if (request.status !== "pending") throw new AppError("This request has already been answered", 409);
  const updated = await updateRequestStatus(request.id, req.body.status);
  if (!updated) throw new AppError("This request has already been answered", 409);
  res.json({ message: `Request ${req.body.status}`, request: updated });
}
