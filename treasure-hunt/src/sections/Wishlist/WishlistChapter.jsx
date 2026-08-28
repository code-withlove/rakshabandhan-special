import React, {
  useEffect,
  useState,
} from "react";

import {
  Box,
  Button,
  CircularProgress,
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
import ChapterTransition from "../../components/ChapterTransition/ChapterTransition";

import {
  getWishlist,
} from "../../services/wishlistService";

const MotionBox = motion.create(Box);


export default function WishlistChapter({
  onContinue,
}) {
  const [wishes, setWishes] =
    useState([]);

  const [loading, setLoading] =
    useState(true);

  const [error, setError] =
    useState("");

  const reduceMotion =
    useReducedMotion();


  useEffect(() => {
    const loadWishlist = async () => {
      try {
        setLoading(true);
        setError("");

        const data =
          await getWishlist();

        setWishes(data);
      } catch (error) {
        console.error(
          "Wishlist loading error:",
          error
        );

        setError(
          "I couldn't find the wishlist right now."
        );
      } finally {
        setLoading(false);
      }
    };

    loadWishlist();
  }, []);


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
            maxWidth: 900,
          }}
        >
          <Stack
            spacing={{
              xs: 5,
              sm: 7,
            }}
            alignItems="center"
          >

            {/* =====================================
                HEADER
            ====================================== */}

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

                  letterSpacing:
                    ".2em",

                  color:
                    "secondary.main",
                }}
              >
                FOR SOMEDAY
              </Typography>

              <Typography
                sx={{
                  fontFamily:
                    '"Cormorant Garamond", Georgia, serif',

                  fontSize: {
                    xs: "2.8rem",
                    sm: "4.2rem",
                  },

                  lineHeight: 1,

                  fontWeight: 500,
                }}
              >
                Your Wishlist
              </Typography>

              <Typography
                sx={{
                  maxWidth: 560,

                  color:
                    "text.secondary",

                  fontSize: {
                    xs: ".94rem",
                    sm: "1rem",
                  },

                  lineHeight: 1.85,
                }}
              >
                A few things you've wished for.
                Some little dreams worth
                remembering.
              </Typography>
            </Stack>


            {/* =====================================
                LOADING
            ====================================== */}

            {loading && (
              <Stack
                spacing={2}
                alignItems="center"
                sx={{
                  py: 8,
                }}
              >
                <CircularProgress />

                <Typography
                  sx={{
                    color:
                      "text.secondary",

                    fontSize:
                      ".85rem",

                    fontStyle:
                      "italic",
                  }}
                >
                  Looking for your wishes...
                </Typography>
              </Stack>
            )}


            {/* =====================================
                ERROR
            ====================================== */}

            {!loading && error && (
              <PaperCard
                sx={{
                  width: "100%",
                  maxWidth: 600,
                  p: 4,
                  textAlign: "center",
                }}
              >
                <Typography
                  sx={{
                    color:
                      "text.secondary",
                  }}
                >
                  {error}
                </Typography>
              </PaperCard>
            )}


            {/* =====================================
                EMPTY WISHLIST
            ====================================== */}

            {!loading &&
              !error &&
              wishes.length === 0 && (
                <PaperCard
                  sx={{
                    width: "100%",
                    maxWidth: 600,
                    p: 5,
                    textAlign:
                      "center",

                    background:
                      "rgba(250,247,240,.82)",
                  }}
                >
                  <DoodleHeart
                    size={28}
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
                        xs: "1.8rem",
                        sm: "2.3rem",
                      },
                    }}
                  >
                    No wishes here yet.
                  </Typography>

                  <Typography
                    sx={{
                      mt: 1.5,

                      color:
                        "text.secondary",

                      lineHeight: 1.8,

                      fontStyle:
                        "italic",
                    }}
                  >
                    But that's okay.
                    Every dream has to start
                    somewhere.
                    <br/>
                    Add your Wishes at last.
                  </Typography>
                </PaperCard>
              )}


            {/* =====================================
                WISHLIST CARDS
            ====================================== */}

            <AnimatePresence>
              {!loading &&
                !error &&
                wishes.map(
                  (wish, index) => (
                    <MotionBox
                      key={wish._id}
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
                      transition={{
                        duration:
                          reduceMotion
                            ? 0
                            : 0.7,

                        delay:
                          reduceMotion
                            ? 0
                            : index * 0.12,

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
                            sm: 5,
                          },

                          py: {
                            xs: 4,
                            sm: 5,
                          },

                          background:
                            "rgba(250,247,240,.84)",

                          boxShadow:
                            "0 20px 55px rgba(63,43,34,.08)",
                        }}
                      >
                        <Stack
                          spacing={1.8}
                        >
                          <Typography
                            sx={{
                              fontSize:
                                ".68rem",

                              letterSpacing:
                                ".18em",

                              color:
                                "secondary.main",
                            }}
                          >
                            WISH{" "}
                            {String(
                              index + 1
                            ).padStart(
                              2,
                              "0"
                            )}
                          </Typography>


                          <Typography
                            sx={{
                              fontFamily:
                                '"Cormorant Garamond", Georgia, serif',

                              fontSize: {
                                xs: "2rem",
                                sm: "2.7rem",
                              },

                              lineHeight:
                                1.1,

                              fontWeight:
                                500,
                            }}
                          >
                            {wish.title}
                          </Typography>


                          {wish.description && (
                            <Typography
                              sx={{
                                color:
                                  "text.secondary",

                                fontSize: {
                                  xs:
                                    ".94rem",
                                  sm:
                                    "1rem",
                                },

                                lineHeight:
                                  1.85,
                              }}
                            >
                              {
                                wish.description
                              }
                            </Typography>
                          )}


                          {wish.isCompleted && (
                            <Typography
                              sx={{
                                pt: 1,

                                fontSize:
                                  ".8rem",

                                color:
                                  "secondary.main",

                                fontStyle:
                                  "italic",
                              }}
                            >
                              ✨ This wish came
                              true.
                            </Typography>
                          )}
                        </Stack>
                      </PaperCard>
                    </MotionBox>
                  )
                )}
            </AnimatePresence>


            {/* =====================================
              CONTINUE
            ====================================== */}

            {!loading && (
              <Button
                variant="outlined"
                onClick={onContinue}
                sx={{
                  mt: 2,

                  minWidth: 190,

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
                ONE LAST THING →
              </Button>
            )}
          </Stack>
        </Box>
      </Box>
    </ChapterTransition>
  );
}