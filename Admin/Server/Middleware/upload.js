const multer = require("multer");
const { CloudinaryStorage } = require("multer-storage-cloudinary");
const cloudinary = require("../config/cloudinary");

/**
 * Cloudinary storage config
 */
const storage = new CloudinaryStorage({
  cloudinary,
  params: async (req, file) => {
    const isVideo = file.mimetype.startsWith("video");

    return {
      folder: "rituals/gallery",
      resource_type: isVideo ? "video" : "image",
      allowed_formats: isVideo
        ? ["mp4"]
        : ["jpg", "jpeg", "png", "webp"],
      public_id: `${Date.now()}-${file.originalname
        .split(".")[0]
        .replace(/\s+/g, "-")
        .toLowerCase()}`,
    };
  },
});

/**
 * File filter (security + validation)
 */
const fileFilter = (req, file, cb) => {
  const isImage =
    file.mimetype.startsWith("image/") &&
    /\.(jpg|jpeg|png|webp)$/i.test(file.originalname);

  const isVideo =
    file.mimetype.startsWith("video/") &&
    /\.(mp4)$/i.test(file.originalname);

  if (isImage || isVideo) {
    cb(null, true);
  } else {
    cb(
      new Error(
        "Invalid file type. Only images (jpg, jpeg, png, webp) and videos (mp4) are allowed."
      )
    );
  }
};

/**
 * Multer upload instance
 */
const upload = multer({
  storage,
  fileFilter,
  limits: {
    fileSize: 50 * 1024 * 1024, // 50MB
    files: 11, // 10 images + 1 video
  },
});

module.exports = upload;
