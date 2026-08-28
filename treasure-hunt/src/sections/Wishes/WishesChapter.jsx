import React, { useState } from "react";

import {
  Box,
  Button,
  Stack,
  Typography,
} from "@mui/material";

import {
  AnimatePresence,
  motion,
  useReducedMotion,
} from "framer-motion";

import DoodleHeart from "../../components/Doodle/DoodleHeart";
import PaperCard from "../../components/PaperCard/PaperCard";
import FinalTreasure from "../FinalTreasure/FinalTreasure";
import WishlistChapter from "../Wishlist/WishlistChapter";
import ChapterTransition from "../../components/ChapterTransition/ChapterTransition";

import {
  wishes,
  wishesClosingMessage,
} from "../../data/wishes";


const MotionBox = motion.create(Box);


export default function WishesChapter() {
  const [activeIndex, setActiveIndex] =
    useState(0);

  const [finished, setFinished] =
    useState(false);

  const [showWishlist, setShowWishlist] =
    useState(false);

  const [showFinalTreasure, setShowFinalTreasure] =
    useState(false);

  const reduceMotion = useReducedMotion();

  const currentWish =
    wishes[activeIndex];

  const isLastWish =
    activeIndex === wishes.length - 1;


  const showNextWish = () => {
    if (isLastWish) {
      setFinished(true);
      return;
    }

    setActiveIndex((previousIndex) =>
      previousIndex + 1
    );
  };


  /* =====================================
     FINAL TREASURE
  ====================================== */

  if (showFinalTreasure) {
    return <FinalTreasure />;
  }


  /* =====================================
     HER WISHLIST
  ====================================== */

  if (showWishlist) {
    return (
      <WishlistChapter
        onContinue={() => {
          setShowWishlist(false);
          setShowFinalTreasure(true);
        }}
      />
    );
  }


  return (
    <ChapterTransition>
      <Box
        component="section"
        sx={{
          minHeight: "100dvh",

          display: "flex",

          justifyContent: "center",

          px: {
            xs: 2.5,
            sm: 5,
          },

          py: {
            xs: 6,
            sm: 9,
          },
        }}
      >
        <Box
          sx={{
            width: "100%",

            maxWidth: 850,
          }}
        >
          <Stack
            spacing={{
              xs: 5,
              sm: 7,
            }}
            alignItems="center"
          >

            {/* ------------------------------------------ */}
            {/* HEADING */}
            {/* ------------------------------------------ */}

            <Stack
              spacing={1.5}
              alignItems="center"
              textAlign="center"
            >
              <DoodleHeart
                size={32}
                sx={{
                  color: "secondary.main",
                }}
              />

              <Typography
                sx={{
                  fontSize: ".72rem",

                  letterSpacing: ".2em",

                  color: "secondary.main",
                }}
              >
                FOR YOU
              </Typography>

              <Typography
                sx={{
                  fontFamily:
                    '"Cormorant Garamond", Georgia, serif',

                  fontSize: {
                    xs: "2.6rem",
                    sm: "4rem",
                  },

                  lineHeight: 1,

                  fontWeight: 500,
                }}
              >
                Things I Wish for You
              </Typography>

              <Typography
                sx={{
                  maxWidth: 540,

                  color: "text.secondary",

                  fontSize: {
                    xs: ".94rem",
                    sm: "1rem",
                  },

                  lineHeight: 1.85,
                }}
              >
                If I could leave a few wishes
                for your future...
              </Typography>
            </Stack>


            {/* ------------------------------------------ */}
            {/* WISH COUNTER */}
            {/* ------------------------------------------ */}

            {!finished && (
              <Typography
                sx={{
                  fontSize: ".72rem",

                  letterSpacing: ".15em",

                  color: "text.secondary",
                }}
              >
                {String(activeIndex + 1).padStart(
                  2,
                  "0"
                )}

                {" / "}

                {String(wishes.length).padStart(
                  2,
                  "0"
                )}
              </Typography>
            )}


            {/* ------------------------------------------ */}
            {/* WISH CARD */}
            {/* ------------------------------------------ */}

            <AnimatePresence mode="wait">
              {!finished && (
                <MotionBox
                  key={currentWish.id}
                  initial={
                    reduceMotion
                      ? false
                      : {
                          opacity: 0,
                          y: 25,
                          scale: 0.98,
                        }
                  }
                  animate={{
                    opacity: 1,
                    y: 0,
                    scale: 1,
                  }}
                  exit={{
                    opacity: 0,
                    y: -20,
                    scale: 0.98,
                  }}
                  transition={{
                    duration:
                      reduceMotion ? 0 : 0.8,

                    ease: [
                      0.22,
                      1,
                      0.36,
                      1,
                    ],
                  }}
                  sx={{
                    width: "100%",
                  }}
                >
                  <PaperCard
                    sx={{
                      width: "100%",

                      maxWidth: 700,

                      mx: "auto",

                      px: {
                        xs: 3,
                        sm: 6,
                      },

                      py: {
                        xs: 5,
                        sm: 7,
                      },

                      textAlign: "center",

                      background:
                        "rgba(250,247,240,.86)",

                      boxShadow:
                        "0 24px 60px rgba(63,43,34,.10)",
                    }}
                  >
                    <Stack
                      spacing={3}
                      alignItems="center"
                    >
                      <DoodleHeart
                        size={24}
                        sx={{
                          color:
                            "secondary.main",
                        }}
                      />

                      <Typography
                        sx={{
                          fontFamily:
                            '"Cormorant Garamond", Georgia, serif',

                          fontSize: {
                            xs: "2.2rem",
                            sm: "3.2rem",
                          },

                          lineHeight: 1.1,

                          fontWeight: 500,
                        }}
                      >
                        {currentWish.title}
                      </Typography>

                      <Typography
                        sx={{
                          maxWidth: 480,

                          color:
                            "text.secondary",

                          fontSize: {
                            xs: ".98rem",
                            sm: "1.05rem",
                          },

                          lineHeight: 1.9,
                        }}
                      >
                        {currentWish.message}
                      </Typography>

                      <Button
                        variant="outlined"
                        onClick={showNextWish}
                        sx={{
                          mt: 2,

                          minWidth: 150,

                          borderColor:
                            "rgba(63,43,34,.3)",

                          color:
                            "text.primary",

                          "&:hover": {
                            borderColor:
                              "primary.main",

                            backgroundColor:
                              "rgba(63,43,34,.04)",
                          },
                        }}
                      >
                        {isLastWish
                          ? "ONE MORE THING →"
                          : "NEXT WISH →"}
                      </Button>
                    </Stack>
                  </PaperCard>
                </MotionBox>
              )}
            </AnimatePresence>


            {/* ------------------------------------------ */}
            {/* FINAL MESSAGE */}
            {/* ------------------------------------------ */}

            <AnimatePresence>
              {finished && (
                <MotionBox
                  initial={
                    reduceMotion
                      ? false
                      : {
                          opacity: 0,
                          y: 25,
                          scale: 0.98,
                        }
                  }
                  animate={{
                    opacity: 1,
                    y: 0,
                    scale: 1,
                  }}
                  transition={{
                    duration:
                      reduceMotion ? 0 : 1,

                    ease: [
                      0.22,
                      1,
                      0.36,
                      1,
                    ],
                  }}
                  sx={{
                    width: "100%",
                  }}
                >
                  <PaperCard
                    sx={{
                      width: "100%",

                      maxWidth: 700,

                      mx: "auto",

                      px: {
                        xs: 3,
                        sm: 6,
                      },

                      py: {
                        xs: 5,
                        sm: 7,
                      },

                      textAlign: "center",

                      background:
                        "rgba(250,247,240,.78)",
                    }}
                  >
                    <DoodleHeart
                      size={32}
                      sx={{
                        color: "secondary.main",

                        mb: 2,
                      }}
                    />

                    <Typography
                      sx={{
                        fontFamily:
                          '"Cormorant Garamond", Georgia, serif',

                        fontSize: {
                          xs: "2rem",
                          sm: "2.8rem",
                        },

                        lineHeight: 1.15,

                        fontWeight: 500,
                      }}
                    >
                      {wishesClosingMessage}
                    </Typography>

                    <Typography
                      sx={{
                        mt: 2,

                        color: "text.secondary",

                        fontSize: ".9rem",

                        lineHeight: 1.8,

                        fontStyle: "italic",
                      }}
                    >
                      And honestly... you deserve
                      every bit of it.
                    </Typography>

                    <Button
                      variant="outlined"
                      onClick={() =>
                        setShowWishlist(true)
                      }
                      sx={{
                        mt: 3,

                        minWidth: 190,

                        borderColor:
                          "rgba(63,43,34,.3)",

                        color: "text.primary",

                        "&:hover": {
                          borderColor:
                            "primary.main",

                          backgroundColor:
                            "rgba(63,43,34,.04)",
                        },
                      }}
                    >
                      ONE MORE THING →
                    </Button>
                  </PaperCard>
                </MotionBox>
              )}
            </AnimatePresence>

          </Stack>
        </Box>
      </Box>
    </ChapterTransition>
  );
}