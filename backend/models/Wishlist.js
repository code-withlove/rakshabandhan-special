import mongoose from "mongoose";

const wishlistSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Wish title is required"],
      trim: true,
      maxlength: 200,
    },

    description: {
      type: String,
      trim: true,
      default: "",
      maxlength: 1000,
    },

    priority: {
      type: Number,
      default: 1,
      min: 1,
    },

    isCompleted: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  }
);

const Wishlist = mongoose.model(
  "Wishlist",
  wishlistSchema
);

export default Wishlist;