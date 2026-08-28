import React from "react";

import { Box } from "@mui/material";

import { motion } from "framer-motion";

import {
  Routes,
  Route,
} from "react-router-dom";

import PaperBackground from "../components/PaperBackground/PaperBackground";

import Intro from "../sections/Intro/Intro";

import WishlistManager from "../sections/WishlistManager/WishlistManager";


const MotionBox = motion.create(Box);


function MainJourney() {
  return (
    <Box
      sx={{
        minHeight: "100dvh",
        overflow: "hidden",
      }}
    >
      <PaperBackground />

      <MotionBox
        component="main"
        initial={{
          opacity: 0,
        }}
        animate={{
          opacity: 1,
        }}
        transition={{
          duration: 1.2,
          ease: "easeOut",
        }}
        sx={{
          position: "relative",
          zIndex: 1,
          minHeight: "100dvh",
        }}
      >
        <Intro />
      </MotionBox>
    </Box>
  );
}


export default function App() {
  return (
    <Routes>

      {/* Emotional Raksha Bandhan journey ❤️ */}
      <Route
        path="/"
        element={<MainJourney />}
      />


      {/* Private Wishlist Manager 🎁 */}
      <Route
        path="/wishlist-manager"
        element={<WishlistManager />}
      />

    </Routes>
  );
}