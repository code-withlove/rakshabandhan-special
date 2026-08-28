import Wishlist from "../models/Wishlist.js";


/* =========================================
   GET ALL WISHES
========================================= */

export const getWishlist = async (
  req,
  res
) => {
  try {
    const wishes = await Wishlist.find()
      .sort({
        priority: 1,
        createdAt: 1,
      });

    res.status(200).json({
      success: true,
      data: wishes,
    });
  } catch (error) {
    console.error(
      "Get wishlist error:",
      error
    );

    res.status(500).json({
      success: false,
      message:
        "Failed to fetch wishlist.",
    });
  }
};


/* =========================================
   CREATE WISH
========================================= */

export const createWish = async (
  req,
  res
) => {
  try {
    const {
      title,
      description,
      priority,
    } = req.body;

    if (!title || !title.trim()) {
      return res.status(400).json({
        success: false,
        message:
          "Wish title is required.",
      });
    }

    const wish = await Wishlist.create({
      title: title.trim(),

      description:
        description?.trim() || "",

      priority:
        priority !== undefined
          ? Number(priority)
          : 1,
    });

    res.status(201).json({
      success: true,
      message:
        "Wish created successfully.",
      data: wish,
    });
  } catch (error) {
    console.error(
      "Create wish error:",
      error
    );

    res.status(500).json({
      success: false,
      message:
        "Failed to create wish.",
    });
  }
};


/* =========================================
   UPDATE WISH
========================================= */

export const updateWish = async (
  req,
  res
) => {
  try {
    const {
      title,
      description,
      priority,
      isCompleted,
    } = req.body;

    const updateData = {};

    if (title !== undefined) {
      if (!title.trim()) {
        return res.status(400).json({
          success: false,
          message:
            "Wish title cannot be empty.",
        });
      }

      updateData.title = title.trim();
    }

    if (description !== undefined) {
      updateData.description =
        description.trim();
    }

    if (priority !== undefined) {
      updateData.priority =
        Number(priority);
    }

    if (isCompleted !== undefined) {
      updateData.isCompleted =
        Boolean(isCompleted);
    }

    const wish =
      await Wishlist.findByIdAndUpdate(
        req.params.id,
        updateData,
        {
          new: true,
          runValidators: true,
        }
      );

    if (!wish) {
      return res.status(404).json({
        success: false,
        message: "Wish not found.",
      });
    }

    res.status(200).json({
      success: true,
      message:
        "Wish updated successfully.",
      data: wish,
    });
  } catch (error) {
    console.error(
      "Update wish error:",
      error
    );

    res.status(500).json({
      success: false,
      message:
        "Failed to update wish.",
    });
  }
};


/* =========================================
   DELETE WISH
========================================= */

export const deleteWish = async (
  req,
  res
) => {
  try {
    const wish =
      await Wishlist.findByIdAndDelete(
        req.params.id
      );

    if (!wish) {
      return res.status(404).json({
        success: false,
        message: "Wish not found.",
      });
    }

    res.status(200).json({
      success: true,
      message:
        "Wish deleted successfully.",
    });
  } catch (error) {
    console.error(
      "Delete wish error:",
      error
    );

    res.status(500).json({
      success: false,
      message:
        "Failed to delete wish.",
    });
  }
};