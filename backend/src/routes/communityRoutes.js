import { Router } from "express";
import { protect } from "../middleware/authMiddleware.js";
import {
  listFavorites, saveFavorite, deleteFavorite,
  sendRequest, listRequests, respondToRequest,
} from "../controllers/communityController.js";

const router = Router();
router.use(protect);
router.get("/favorites", listFavorites);
router.post("/favorites/:listingId", saveFavorite);
router.delete("/favorites/:listingId", deleteFavorite);
router.get("/requests", listRequests);
router.post("/requests/:listingId", sendRequest);
router.patch("/requests/:id", respondToRequest);
export default router;
