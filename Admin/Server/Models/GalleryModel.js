const mongoose = require("mongoose");

const IMAGE_REGEX = /\.(jpg|jpeg|png|webp)$/i;
const VIDEO_REGEX = /\.(mp4)$/i;

const gallerySchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Title is required"],
      trim: true,
      maxlength: [150, "Title cannot exceed 150 characters"],
      index: true,
    },

    description: {
      type: String,
      trim: true,
      maxlength: [500, "Description cannot exceed 500 characters"],
    },

    images: [
      {
        type: String,
        validate: {
          validator: (v) => IMAGE_REGEX.test(v),
          message: "Invalid image format (jpg, jpeg, png, webp only)",
        },
      },
    ],

    videoUrl: {
      type: String,
      validate: {
        validator: (v) => !v || VIDEO_REGEX.test(v),
        message: "Invalid video format (mp4 only)",
      },
    },

    status: {
      type: String,
      enum: {
        values: ["active", "inactive"],
        message: "Status must be either active or inactive",
      },
      default: "active",
      index: true,
    },

    // createdBy: {
    //   type: mongoose.Schema.Types.ObjectId,
    //   ref: "User",
    //   required: true,
    //   index: true,
    // },
  },
  {
    timestamps: true,
    minimize: false,
  }
);

/**
 * Ensure at least one media exists
 * (Modern async-safe Mongoose pattern)
 */
gallerySchema.pre("validate", function () {
  if (
    (!this.images || this.images.length === 0) &&
    !this.videoUrl
  ) {
    throw new Error(
      "Gallery must contain at least one image or one video"
    );
  }
});

module.exports = mongoose.model("Gallery", gallerySchema);
