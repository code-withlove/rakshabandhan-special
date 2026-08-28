import React, { useState } from "react";

import { Box, Button, Stack, Typography } from "@mui/material";

import { useNavigate } from "react-router-dom";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

import DoodleHeart from "../../components/Doodle/DoodleHeart";
import PaperCard from "../../components/PaperCard/PaperCard";

import { finalTreasure } from "../../data/finalTreasure";

import ChapterTransition from "../../components/ChapterTransition/ChapterTransition";

const MotionBox = motion.create(Box);

export default function FinalTreasure() {
  const [step, setStep] = useState(0);

  const navigate = useNavigate();
  const reduceMotion = useReducedMotion();

  const showReveal = () => {
    setStep(1);
  };

  const showCelebration = () => {
    setStep(2);
  };

  return (
    <ChapterTransition>
      <Box
        component="section"
        sx={{
          minHeight: "100dvh",

          display: "flex",

          alignItems: "center",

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
          <AnimatePresence mode="wait">
            {/* ========================================== */}
            {/* STEP 1 — INTRO */}
            {/* ========================================== */}

            {step === 0 && (
              <MotionBox
                key="intro"
                initial={
                  reduceMotion
                    ? false
                    : {
                        opacity: 0,
                        y: 25,
                      }
                }
                animate={{
                  opacity: 1,
                  y: 0,
                }}
                exit={{
                  opacity: 0,
                  y: -20,
                }}
                transition={{
                  duration: reduceMotion ? 0 : 0.9,

                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <Stack spacing={4} alignItems="center" textAlign="center">
                  <DoodleHeart
                    size={34}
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
                    {finalTreasure.intro.eyebrow}
                  </Typography>

                  <Typography
                    sx={{
                      fontFamily: '"Cormorant Garamond", Georgia, serif',

                      fontSize: {
                        xs: "3rem",
                        sm: "4.5rem",
                      },

                      lineHeight: 1,

                      fontWeight: 500,
                    }}
                  >
                    {finalTreasure.intro.title}
                  </Typography>

                  <Typography
                    sx={{
                      maxWidth: 540,

                      color: "text.secondary",

                      fontSize: {
                        xs: ".98rem",
                        sm: "1.05rem",
                      },

                      lineHeight: 1.9,
                    }}
                  >
                    {finalTreasure.intro.message}
                  </Typography>

                  <Button
                    variant="outlined"
                    onClick={showReveal}
                    sx={{
                      mt: 2,

                      minWidth: 170,

                      borderColor: "rgba(63,43,34,.3)",

                      color: "text.primary",

                      "&:hover": {
                        borderColor: "primary.main",

                        backgroundColor: "rgba(63,43,34,.04)",
                      },
                    }}
                  >
                    TELL ME →
                  </Button>
                </Stack>
              </MotionBox>
            )}

            {/* ========================================== */}
            {/* STEP 2 — REVEAL */}
            {/* ========================================== */}

            {step === 1 && (
              <MotionBox
                key="reveal"
                initial={
                  reduceMotion
                    ? false
                    : {
                        opacity: 0,
                        y: 30,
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
                }}
                transition={{
                  duration: reduceMotion ? 0 : 1,

                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <PaperCard
                  sx={{
                    width: "100%",

                    maxWidth: 750,

                    mx: "auto",

                    px: {
                      xs: 3,
                      sm: 7,
                    },

                    py: {
                      xs: 5,
                      sm: 8,
                    },

                    textAlign: "center",

                    background: "rgba(250,247,240,.88)",

                    boxShadow: "0 28px 70px rgba(63,43,34,.12)",
                  }}
                >
                  <Stack spacing={4} alignItems="center">
                    <Typography
                      sx={{
                        fontFamily: '"Cormorant Garamond", Georgia, serif',

                        fontSize: {
                          xs: "1.8rem",
                          sm: "2.6rem",
                        },

                        lineHeight: 1.2,

                        color: "text.secondary",
                      }}
                    >
                      {finalTreasure.reveal.firstLine}
                    </Typography>

                    <MotionBox
                      initial={
                        reduceMotion
                          ? false
                          : {
                              opacity: 0,
                              y: 18,
                            }
                      }
                      animate={{
                        opacity: 1,
                        y: 0,
                      }}
                      transition={{
                        duration: 1,
                        delay: 0.5,
                      }}
                    >
                      <DoodleHeart
                        size={38}
                        sx={{
                          color: "secondary.main",
                        }}
                      />
                    </MotionBox>

                    <Typography
                      sx={{
                        fontFamily: '"Cormorant Garamond", Georgia, serif',

                        fontSize: {
                          xs: "2.5rem",
                          sm: "4rem",
                        },

                        lineHeight: 1.08,

                        fontWeight: 500,
                      }}
                    >
                      {finalTreasure.reveal.secondLine}
                    </Typography>

                    <Typography
                      sx={{
                        maxWidth: 570,

                        color: "text.secondary",

                        fontSize: {
                          xs: ".94rem",
                          sm: "1rem",
                        },

                        lineHeight: 1.9,
                      }}
                    >
                      {finalTreasure.reveal.message}
                    </Typography>

                    <Button
                      variant="outlined"
                      onClick={showCelebration}
                      sx={{
                        mt: 2,

                        minWidth: 190,

                        borderColor: "rgba(63,43,34,.3)",

                        color: "text.primary",

                        "&:hover": {
                          borderColor: "primary.main",

                          backgroundColor: "rgba(63,43,34,.04)",
                        },
                      }}
                    >
                      ONE LAST PAGE →
                    </Button>
                  </Stack>
                </PaperCard>
              </MotionBox>
            )}

            {/* ========================================== */}
            {/* STEP 3 — FINAL CELEBRATION */}
            {/* ========================================== */}

            {step === 2 && (
              <MotionBox
                key="celebration"
                initial={
                  reduceMotion
                    ? false
                    : {
                        opacity: 0,
                        y: 30,
                        scale: 0.98,
                      }
                }
                animate={{
                  opacity: 1,
                  y: 0,
                  scale: 1,
                }}
                transition={{
                  duration: reduceMotion ? 0 : 1.1,

                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <Stack spacing={5} alignItems="center" textAlign="center">
                  <DoodleHeart
                    size={45}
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
                    FOR MY SISTER
                  </Typography>

                  <Typography
                    sx={{
                      fontFamily: '"Cormorant Garamond", Georgia, serif',

                      fontSize: {
                        xs: "3rem",
                        sm: "5rem",
                      },

                      lineHeight: 0.95,

                      fontWeight: 500,
                    }}
                  >
                    {finalTreasure.celebration.title}
                  </Typography>

                  <PaperCard
                    sx={{
                      width: "100%",

                      maxWidth: 700,

                      px: {
                        xs: 3,
                        sm: 6,
                      },

                      py: {
                        xs: 4,
                        sm: 6,
                      },

                      background: "rgba(250,247,240,.76)",

                      boxShadow: "0 20px 55px rgba(63,43,34,.08)",
                    }}
                  >
                    <Typography
                      sx={{
                        color: "text.secondary",

                        fontSize: {
                          xs: ".98rem",
                          sm: "1.05rem",
                        },

                        lineHeight: 1.95,
                      }}
                    >
                      {finalTreasure.celebration.message}
                    </Typography>

                    <Typography
                      sx={{
                        mt: 3,

                        fontFamily: '"Cormorant Garamond", Georgia, serif',

                        fontSize: {
                          xs: "1.5rem",
                          sm: "1.9rem",
                        },

                        fontStyle: "italic",
                      }}
                    >
                      {finalTreasure.signature}
                    </Typography>
                  </PaperCard>

                  <Typography
                    sx={{
                      fontSize: ".78rem",

                      color: "text.secondary",

                      fontStyle: "italic",
                    }}
                  >
                    ♡
                  </Typography>

                  <Box
                    sx={{
                        pt: 12,
                        pb: 4,

                        textAlign: "center",
                    }}
                    >
                    <Typography
                        sx={{
                        fontSize: ".7rem",

                        letterSpacing: ".18em",

                        color: "text.secondary",

                        mb: 2,
                        }}
                    >
                        P.S.
                    </Typography>

                    <Typography
                        sx={{
                        fontFamily:
                            '"Cormorant Garamond", Georgia, serif',

                        fontSize: {
                            xs: "1.7rem",
                            sm: "2.2rem",
                        },

                        lineHeight: 1.25,

                        maxWidth: 480,

                        mx: "auto",
                        }}
                    >
                        There's still one little corner
                        of this place that's only yours.
                    </Typography>

                    <Button
                        variant="text"
                        onClick={() =>
                        navigate("/wishlist-manager")
                        }
                        sx={{
                        mt: 3,

                        color: "secondary.main",

                        fontSize: ".75rem",

                        letterSpacing: ".14em",

                        "&:hover": {
                            backgroundColor:
                            "rgba(63,43,34,.04)",
                        },
                        }}
                    >
                        FIND IT →
                    </Button>
                    </Box>
                </Stack>
              </MotionBox>
            )}
          </AnimatePresence>
        </Box>
      </Box>
    </ChapterTransition>
  );
}
