import React from "react";
import { Box, Typography } from "@mui/material";
import { motion } from "framer-motion";

const MotionBox = motion.create(Box);

export default function RevealText({
  children,
  delay = 0,
  variant = "body1",
  sx,
}) {
  return (
    <MotionBox
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] }}
      sx={sx}
    >
      <Typography variant={variant}>{children}</Typography>
    </MotionBox>
  );
}