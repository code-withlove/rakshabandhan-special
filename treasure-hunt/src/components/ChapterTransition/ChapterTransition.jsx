import React, { useEffect } from "react";

import { Box } from "@mui/material";

import {
  motion,
  useReducedMotion,
} from "framer-motion";

const MotionBox = motion.create(Box);

export default function ChapterTransition({
  children,
}) {
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: reduceMotion
        ? "auto"
        : "smooth",
    });
  }, [reduceMotion]);

  return (
    <MotionBox
      initial={
        reduceMotion
          ? false
          : {
              opacity: 0,
              y: 24,
            }
      }
      animate={{
        opacity: 1,
        y: 0,
      }}
      transition={{
        duration: reduceMotion
          ? 0
          : 0.75,

        ease: [
          0.22,
          1,
          0.36,
          1,
        ],
      }}
      sx={{
        width: "100%",
        minHeight: "100%",
      }}
    >
      {children}
    </MotionBox>
  );
}