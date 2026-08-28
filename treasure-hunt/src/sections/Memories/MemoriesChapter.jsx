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
import ThingsIDontSay from "../ThingsIDontSay/ThingsIDontSay";
import ChapterTransition from "../../components/ChapterTransition";

import {
  memories,
  memoriesClosingLine,
} from "../../data/memories";

const MotionBox = motion.create(Box);

export default function MemoriesChapter() {
  const [activeMemory, setActiveMemory] = useState("then");
  const [showEmotionalChapter, setShowEmotionalChapter] = useState(false);

  const reduceMotion = useReducedMotion();

  const currentMemory = memories[activeMemory];

  const showNow = () => {
    setActiveMemory("now");
  };

  if (showEmotionalChapter) {
    return <ThingsIDontSay />;
  }

  return (
    <ChapterTransition>
      <Box
        component="section"
        sx={{
          minHeight: "100dvh",

          px: {
            xs: 2.5,
            sm: 5,
          },

          py: {
            xs: 6,
            sm: 9,
          },

          display: "flex",
          justifyContent: "center",
        }}
      >
        <Box
          sx={{
            width: "100%",
            maxWidth: 980,
          }}
        >
          <Stack
            spacing={{
              xs: 5,
              sm: 7,
            }}
            alignItems="center"
          >
            {/* Chapter heading */}

            <Stack
              spacing={1.5}
              alignItems="center"
              textAlign="center"
            >
              <DoodleHeart
                size={30}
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
                TREASURE FOUND #01
              </Typography>

              <Typography
                sx={{
                  fontFamily:
                    '"Cormorant Garamond", Georgia, serif',

                  fontSize: {
                    xs: "2.7rem",
                    sm: "4rem",
                  },

                  lineHeight: 1,

                  fontWeight: 500,
                }}
              >
                Our Memories
              </Typography>

              <Typography
                sx={{
                  maxWidth: 510,

                  color: "text.secondary",

                  fontSize: {
                    xs: ".94rem",
                    sm: "1rem",
                  },

                  lineHeight: 1.85,
                }}
              >
                Let's go back for a moment.
              </Typography>
            </Stack>

            {/* Memory */}

            <AnimatePresence mode="wait">
              <MotionBox
                key={currentMemory.id}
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
                exit={{
                  opacity: 0,
                  y: -18,
                }}
                transition={{
                  duration: reduceMotion ? 0 : 0.85,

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
                <Stack
                  spacing={{
                    xs: 3,
                    sm: 4,
                  }}
                  alignItems="center"
                >
                  {/* Label */}

                  <Typography
                    sx={{
                      fontFamily:
                        '"Cormorant Garamond", Georgia, serif',

                      fontSize: {
                        xs: "1.65rem",
                        sm: "2rem",
                      },

                      letterSpacing: ".08em",

                      color: "text.primary",
                    }}
                  >
                    {currentMemory.label}
                  </Typography>

                  {/* Photograph */}

                  <PaperCard
                    sx={{
                      width: "100%",

                      maxWidth: 760,

                      p: {
                        xs: 1.2,
                        sm: 1.8,
                      },

                      transform:
                        activeMemory === "then"
                          ? "rotate(-0.55deg)"
                          : "rotate(0.45deg)",

                      background:
                        "rgba(250,247,240,.94)",

                      boxShadow:
                        "0 24px 60px rgba(63,43,34,.13)",
                    }}
                  >
                    <Box
                      sx={{
                        position: "relative",

                        width: "100%",

                        overflow: "hidden",

                        backgroundColor:
                          "rgba(231,216,194,.35)",

                        aspectRatio: {
                          xs: "4 / 5",
                          sm: "16 / 10",
                        },
                      }}
                    >
                      <Box
                        component="img"
                        src={currentMemory.image}
                        alt={`${currentMemory.label} memory`}
                        sx={{
                          width: "100%",
                          height: { sm: "100%", md: "120vh" },

                          display: "block",

                          objectFit: "cover",

                          objectPosition: "center",

                          filter:
                            "saturate(.94) contrast(.98)",

                          transition:
                            "transform 1.2s ease",

                          "&:hover": {
                            transform: {
                              sm: "scale(1.015)",
                            },
                          },
                        }}
                      />
                    </Box>
                  </PaperCard>

                  {/* Memory text */}

                  <Stack
                    spacing={1.2}
                    alignItems="center"
                    textAlign="center"
                    sx={{
                      maxWidth: 620,
                    }}
                  >
                    <Typography
                      sx={{
                        fontFamily:
                          '"Cormorant Garamond", Georgia, serif',

                        fontSize: {
                          xs: "1.75rem",
                          sm: "2.25rem",
                        },

                        lineHeight: 1.15,

                        fontWeight: 500,
                      }}
                    >
                      {currentMemory.title}
                    </Typography>

                    <Typography
                      sx={{
                        maxWidth: 530,

                        color: "text.secondary",

                        lineHeight: 1.85,

                        fontSize: {
                          xs: ".9rem",
                          sm: ".98rem",
                        },
                      }}
                    >
                      {currentMemory.caption}
                    </Typography>
                  </Stack>

                  {/* THEN → NOW */}

                  {activeMemory === "then" && (
                    <MotionBox
                      initial={
                        reduceMotion
                          ? false
                          : {
                              opacity: 0,
                              y: 10,
                            }
                      }
                      animate={{
                        opacity: 1,
                        y: 0,
                      }}
                      transition={{
                        duration: 0.8,
                        delay: 0.4,
                      }}
                    >
                      <Button
                        variant="outlined"
                        onClick={showNow}
                        sx={{
                          mt: 1,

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
                        NOW →
                      </Button>
                    </MotionBox>
                  )}
                </Stack>
              </MotionBox>
            </AnimatePresence>

            {/* Closing line */}

            {activeMemory === "now" && (
              <MotionBox
                initial={
                  reduceMotion
                    ? false
                    : {
                        opacity: 0,
                        y: 20,
                      }
                }
                animate={{
                  opacity: 1,
                  y: 0,
                }}
                transition={{
                  duration: 1,

                  delay: 0.25,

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
                      xs: 4,
                      sm: 5,
                    },

                    textAlign: "center",

                    background:
                      "rgba(250,247,240,.72)",

                    boxShadow:
                      "0 18px 45px rgba(63,43,34,.07)",
                  }}
                >
                  <DoodleHeart
                    size={28}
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
                        sm: "2.7rem",
                      },

                      lineHeight: 1.1,

                      fontWeight: 500,
                    }}
                  >
                    {memoriesClosingLine}
                  </Typography>

                  <Typography
                    sx={{
                      mt: 1.8,

                      color: "text.secondary",

                      fontSize: ".9rem",

                      lineHeight: 1.8,

                      fontStyle: "italic",
                    }}
                  >
                    And I think that's one of my favorite
                    things about us.
                  </Typography>

                  <Button
                    variant="outlined"
                    onClick={() =>
                      setShowEmotionalChapter(true)
                    }
                    sx={{
                      mt: 2.5,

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
                    THERE&apos;S SOMETHING ELSE →
                  </Button>
                </PaperCard>
              </MotionBox>
            )}
          </Stack>
        </Box>
      </Box>
    </ChapterTransition>
  );
}