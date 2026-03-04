const express = require("express");

const GalleryController = require("../Controllers/GalleryController");
const UserController = require("../Controllers/userController");

const upload = require("../Middleware/upload");
const authenticate = require("../Middleware/authentications");

const router = express.Router();

router.post("/auth/register", UserController.register);
router.post("/auth/login", UserController.login);

// Public – get gallery
router.get("/gallery", GalleryController.getGallery);

// Protected – create gallery item
router.post(
  "/gallery",
  authenticate,
  upload.fields([
    { name: "images", maxCount: 10 },
    { name: "video", maxCount: 1 },
  ]),
  GalleryController.addToGallery
);

// Protected – delete gallery item
router.delete(
  "/gallery/:id",
  authenticate,
  GalleryController.deleteFromGallery
);

module.exports = router;
