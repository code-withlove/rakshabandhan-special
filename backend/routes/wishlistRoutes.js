import express from "express";

import {
  getWishlist,
  createWish,
  updateWish,
  deleteWish,
} from "../controllers/wishlistController.js";

import {
  verifyWishlistAccess,
} from "../controllers/wishlistAccessController.js";

const router = express.Router();


/* =========================================
   VERIFY WISHLIST ACCESS
========================================= */

router.post(
  "/verify-access",
  verifyWishlistAccess
);


/* =========================================
   WISHLIST ROUTES
========================================= */


router
  .route("/")
  .get(getWishlist)
  .post(createWish);


router
  .route("/:id")
  .put(updateWish)
  .delete(deleteWish);


export default router;