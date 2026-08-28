export const verifyWishlistAccess = (
  req,
  res
) => {
  try {
    const { answer } = req.body;

    if (!answer || !answer.trim()) {
      return res.status(400).json({
        success: false,
        message: "Please enter your answer.",
      });
    }

    const correctAnswer =
      process.env.WISHLIST_SECURITY_ANSWER;

    if (!correctAnswer) {
      console.error(
        "WISHLIST_SECURITY_ANSWER is not configured."
      );

      return res.status(500).json({
        success: false,
        message:
          "Wishlist access is not configured.",
      });
    }

    const normalizedAnswer =
      answer.trim().toLowerCase();

    const normalizedCorrectAnswer =
      correctAnswer.trim().toLowerCase();

    if (
      normalizedAnswer !==
      normalizedCorrectAnswer
    ) {
      return res.status(401).json({
        success: false,
        message: "That's not the right answer.",
      });
    }

    return res.status(200).json({
      success: true,
      message:
        "Wishlist unlocked successfully.",
    });
  } catch (error) {
    console.error(
      "Wishlist access verification error:",
      error
    );

    return res.status(500).json({
      success: false,
      message:
        "Something went wrong. Please try again.",
    });
  }
};