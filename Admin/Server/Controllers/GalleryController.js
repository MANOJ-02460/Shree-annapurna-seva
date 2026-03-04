const Gallery = require("../Models/GalleryModel");

/**
 * GET /api/gallery
 * Public – list gallery items
 */
exports.getGallery = async (req, res) => {
  try {
    const gallery = await Gallery.find({ status: "active" })
      .sort({ createdAt: -1 })
      .lean();

    return res.status(200).json({
      count: gallery.length,
      data: gallery,
    });
  } catch (error) {
    console.error("GET GALLERY ERROR:", error);
    return res.status(500).json({
      message: "Error fetching gallery",
    });
  }
};

/**
 * POST /api/gallery
 * Protected – admin only
 */
exports.addToGallery = async (req, res) => {
  try {
    if (!req.user?.id) {
      return res.status(401).json({
        message: "Unauthorized",
      });
    }

    const { title, description, status } = req.body;

    if (!title?.trim()) {
      return res.status(400).json({
        message: "Title is required",
      });
    }

    const images =
      req.files?.images?.map((file) => file.path) || [];

    const videoUrl =
      req.files?.video?.[0]?.path || null;

    const galleryItem = new Gallery({
      title: title.trim(),
      description: description?.trim(),
      images,
      videoUrl,
      status: status || "active",
      createdBy: req.user.id,
    });

    await galleryItem.save();

    return res.status(201).json({
      message: "Gallery item created successfully",
      data: galleryItem,
    });
  } catch (error) {
    console.error("ADD GALLERY ERROR:", error);

    // Validation / schema errors
    if (error.name === "ValidationError") {
      return res.status(400).json({
        message: error.message,
      });
    }

    return res.status(500).json({
      message: "Error adding to gallery",
    });
  }
};

/**
 * DELETE /api/gallery/:id
 * Protected – admin only
 */
exports.deleteFromGallery = async (req, res) => {
  try {
    if (!req.user?.id) {
      return res.status(401).json({
        message: "Unauthorized",
      });
    }

    const { id } = req.params;

    const deletedItem = await Gallery.findByIdAndDelete(id);

    if (!deletedItem) {
      return res.status(404).json({
        message: "Gallery item not found",
      });
    }

    return res.status(200).json({
      message: "Gallery item deleted successfully",
    });
  } catch (error) {
    console.error("DELETE GALLERY ERROR:", error);
    return res.status(500).json({
      message: "Error deleting gallery item",
    });
  }
};
