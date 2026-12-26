
import { Router } from "express";
import { protect } from "../middleware/authMiddleware.js";
import listingUpload from "../middleware/listingUpload.js";

import {
  listListings,
  listMyListings,
  getListing,
  addListing,
  editListing,
  removeListing,
} from "../controllers/listingController.js";

const router = Router();

// Browse all listings
router.get("/", listListings);

// Get the logged-in user's listings
router.get("/mine", protect, listMyListings);

// View an individual listing
router.get("/:id", getListing);

// Create a listing with an optional image
router.post(
  "/",
  protect,
  listingUpload.single("image"),
  addListing
);

// Update a listing and optionally replace or remove its image
router.put(
  "/:id",
  protect,
  listingUpload.single("image"),
  editListing
);

// Delete a listing
router.delete("/:id", protect, removeListing);

export default router;
