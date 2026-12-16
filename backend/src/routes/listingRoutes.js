import { Router } from "express";
import { protect } from "../middleware/authMiddleware.js";
import {
  listListings,
  listMyListings,
  getListing,
  addListing,
  editListing,
  removeListing,
} from "../controllers/listingController.js";

const router = Router();

// Browsing and viewing listings
router.get("/", listListings);
router.get("/mine", protect, listMyListings);
router.get("/:id", getListing);

// Creating, updating and deleting require a logged-in account.
// The controller checks ownership; admins may manage any listing.
router.post("/", protect, addListing);
router.put("/:id", protect, editListing);
router.delete("/:id", protect, removeListing);

export default router;
