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
import WishesChapter from "../Wishes/WishesChapter";
import ChapterTransition from "../../components/ChapterTransition/ChapterTransition";

import {
  emotionalMoments,
  emotionalClosing,
} from "../../data/emotional";

const MotionBox = motion.create(Box);

export default function ThingsIDontSay() {
  const [activeMoment, setActiveMoment] =
    useState("sofa");

  const [finished, setFinished] =
    useState(false);

  const [showWishes, setShowWishes] =
    useState(false);

  const reduceMotion = useReducedMotion();

  const currentMoment =
    emotionalMoments[activeMoment];

  const showToy = () => {
    setActiveMoment("toy");
  };

  const finishChapter = () => {
    setFinished(true);
  };

  if (showWishes) {
    return <WishesChapter />;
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

            maxWidth: 950,
          }}
        >
          <Stack
            spacing={{
              xs: 5,
              sm: 7,
            }}
            alignItems="center"
          >
            {/* --------------------------------------------- */}
            {/* HEADING */}
            {/* --------------------------------------------- */}

            <Stack
              spacing={1.5}
              alignItems="center"
              textAlign="center"
            >
              <DoodleHeart
                size={32}
                sx={{
                  color:
                    "secondary.main",
                }}
              />

              <Typography
                sx={{
                  fontSize: ".72rem",

                  letterSpacing: ".2em",

                  color:
                    "secondary.main",
                }}
              >
                A FEW THINGS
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
                Things I Don&apos;t Say Enough
              </Typography>

              <Typography
                sx={{
                  maxWidth: 560,

                  color:
                    "text.secondary",

                  lineHeight: 1.85,

                  fontSize: {
                    xs: ".94rem",
                    sm: "1rem",
                  },
                }}
              >
                Some things don't need a
                reason to be remembered.
              </Typography>
            </Stack>

            {/* --------------------------------------------- */}
            {/* MEMORY */}
            {/* --------------------------------------------- */}

            <AnimatePresence mode="wait">
              {!finished && (
                <MotionBox
                  key={
                    currentMoment.id
                  }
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
                    duration:
                      reduceMotion
                        ? 0
                        : 0.85,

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
                    spacing={4}
                    alignItems="center"
                  >
                    {/* LABEL */}

                    <Typography
                      sx={{
                        fontSize: ".7rem",

                        letterSpacing:
                          ".18em",

                        color:
                          "text.secondary",
                      }}
                    >
                      {
                        currentMoment.label
                      }
                    </Typography>

                    {/* PHOTO */}

                    <PaperCard
                      sx={{
                        width: "100%",

                        maxWidth: 760,

                        p: {
                          xs: 1.2,
                          sm: 1.8,
                        },

                        background:
                          "rgba(250,247,240,.94)",

                        boxShadow:
                          "0 25px 65px rgba(63,43,34,.14)",

                        transform:
                          activeMoment ===
                          "sofa"
                            ? "rotate(.45deg)"
                            : "rotate(-.45deg)",
                      }}
                    >
                      <Box
                        sx={{
                          width:
                            "100%",

                          overflow:
                            "hidden",

                          aspectRatio: {
                            xs: "4 / 5",
                            sm: "16 / 10",
                          },

                          backgroundColor:
                            "rgba(231,216,194,.3)",
                        }}
                      >
                        <Box
                          component="img"
                          src={
                            currentMoment.image
                          }
                          alt={
                            currentMoment.title
                          }
                          sx={{
                            width:
                              "100%",

                            height: { sm: "100%", md: "120vh" },

                            display:
                              "block",

                            objectFit:
                              "cover",

                            objectPosition:
                              "center",

                            filter:
                              "saturate(.94)",

                            transition:
                              "transform 1.2s ease",

                            "&:hover": {
                              transform:
                                "scale(1.015)",
                            },
                          }}
                        />
                      </Box>
                    </PaperCard>

                    {/* TEXT */}

                    <Stack
                      spacing={1.5}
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
                            xs: "1.8rem",
                            sm: "2.4rem",
                          },

                          lineHeight:
                            1.15,

                          fontWeight:
                            500,
                        }}
                      >
                        {
                          currentMoment.title
                        }
                      </Typography>

                      <Typography
                        sx={{
                          maxWidth: 530,

                          color:
                            "text.secondary",

                          lineHeight:
                            1.9,

                          fontSize: {
                            xs: ".9rem",
                            sm: ".98rem",
                          },
                        }}
                      >
                        {
                          currentMoment.text
                        }
                      </Typography>
                    </Stack>

                    {/* NEXT */}

                    {activeMoment ===
                      "sofa" && (
                      <Button
                        variant="outlined"
                        onClick={
                          showToy
                        }
                        sx={{
                          mt: 1,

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
                        THERE&apos;S MORE →
                      </Button>
                    )}

                    {/* FINISH */}

                    {activeMoment ===
                      "toy" && (
                      <Button
                        variant="outlined"
                        onClick={
                          finishChapter
                        }
                        sx={{
                          mt: 1,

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
                        KEEP THIS →
                      </Button>
                    )}
                  </Stack>
                </MotionBox>
              )}
            </AnimatePresence>

            {/* --------------------------------------------- */}
            {/* CLOSING */}
            {/* --------------------------------------------- */}

            <AnimatePresence>
              {finished && (
                <MotionBox
                  initial={{
                    opacity: 0,

                    y: 25,

                    scale: 0.98,
                  }}
                  animate={{
                    opacity: 1,

                    y: 0,

                    scale: 1,
                  }}
                  transition={{
                    duration: 1,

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
                        xs: 4.5,
                        sm: 6,
                      },

                      textAlign:
                        "center",

                      background:
                        "rgba(250,247,240,.78)",
                    }}
                  >
                    <DoodleHeart
                      size={30}
                      sx={{
                        color:
                          "secondary.main",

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

                        lineHeight:
                          1.15,

                        fontWeight:
                          500,
                      }}
                    >
                      {emotionalClosing}
                    </Typography>

                    <Typography
                      sx={{
                        mt: 2,

                        color:
                          "text.secondary",

                        lineHeight:
                          1.85,

                        fontSize:
                          ".9rem",

                        fontStyle:
                          "italic",
                      }}
                    >
                      And maybe that's
                      something I should
                      say a little more
                      often.
                    </Typography>

                    <Button
                      variant="outlined"
                      onClick={() => setShowWishes(true)}
                      sx={{
                          mt: 3,

                          minWidth: 180,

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