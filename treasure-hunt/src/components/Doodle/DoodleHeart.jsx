import React from "react";
import { Box } from "@mui/material";
import { motion } from "framer-motion";

const MotionBox = motion.create(Box);

export default function DoodleHeart({ size = 34, sx }) {
  return (
    <MotionBox
      component="svg"
      viewBox="0 0 100 90"
      aria-hidden="true"
      initial={{ opacity: 0, scale: 0.8, rotate: -8 }}
      animate={{ opacity: 1, scale: 1, rotate: 0 }}
      transition={{ duration: 1.1, ease: "easeOut" }}
      sx={{
        width: size,
        height: size,
        overflow: "visible",
        ...sx,
      }}
    >
      <path
        d="M50 78 C43 69 10 50 10 25 C10 9 31 3 43 17 L50 25 L57 17 C69 3 90 9 90 25 C90 50 57 69 50 78Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </MotionBox>
  );
}