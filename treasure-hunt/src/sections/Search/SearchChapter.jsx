import React, { useMemo, useState } from "react";

import {
  Alert,
  Box,
  Button,
  Chip,
  Fade,
  InputAdornment,
  Stack,
  TextField,
  Typography,
} from "@mui/material";

import {
  AnimatePresence,
  motion,
  useReducedMotion,
} from "framer-motion";

import SearchIcon from "@mui/icons-material/Search";

import DoodleHeart from "../../components/Doodle/DoodleHeart";
import PaperCard from "../../components/PaperCard/PaperCard";
import ChapterTransition from "../../components/ChapterTransition";

import {
  discoveryWords,
  treasureSearchTerms,
} from "../../data/searchTreasures";

import MemoriesChapter from "../Memories/MemoriesChapter";

const MotionBox = motion.create(Box);

function normalize(value) {
  return value
    .trim()
    .toLowerCase()
    .replace(/\s+/g, " ");
}

export default function SearchChapter() {
  const [query, setQuery] = useState("");
  const [found, setFound] = useState(false);
  const [hintVisible, setHintVisible] = useState(false);
  const [searched, setSearched] = useState(false);
  const [showMemories, setShowMemories] = useState(false);

  const reduceMotion = useReducedMotion();

  const fragments = useMemo(
    () =>
      discoveryWords.map((word, index) => ({
        word,
        index,

        x: `${8 + ((index * 37) % 84)}%`,

        y: `${14 + ((index * 53) % 72)}%`,

        rotate: ((index * 17) % 9) - 4,

        delay: (index % 8) * 0.08,
      })),
    []
  );

  const submitSearch = (event) => {
    event.preventDefault();

    const value = normalize(query);

    if (!value) {
      return;
    }

    setSearched(true);

    const isTreasure =
      treasureSearchTerms.includes(value);

    if (isTreasure) {
      setFound(true);
      setHintVisible(false);
      return;
    }

    /*
     * Important:
     * If the user previously found the treasure and
     * then searches for something else, don't keep the
     * previous "found" state alive.
     */
    setFound(false);
  };

  const useHint = () => {
    setHintVisible(true);

    setQuery("memory");

    /*
     * We don't immediately reveal the treasure.
     * She still has to press SEARCH.
     */
    setSearched(false);
    setFound(false);
  };

  const openMemories = () => {
    setShowMemories(true);
  };

  /*
   * Stage 2 → Stage 3
   *
   * We keep this as an in-component transition rather
   * than introducing another route. The whole experience
   * is intended to feel like one continuous scrapbook.
   */
  if (showMemories) {
    return <MemoriesChapter />;
  }

  if (found) {
  return (
    <ChapterTransition>
      <Box
        component="section"
        sx={{
          minHeight: "100dvh",

          display: "grid",

          placeItems: "center",

          px: {
            xs: 2.5,
            sm: 5,
          },

          py: {
            xs: 5,
            sm: 7,
          },
        }}
      >
        <MotionBox
          initial={
            reduceMotion
              ? false
              : {
                  opacity: 0,
                  y: 18,
                  scale: 0.98,
                }
          }
          animate={{
            opacity: 1,
            y: 0,
            scale: 1,
          }}
          transition={{
            duration: reduceMotion ? 0 : 1,
            ease: [
              0.22,
              1,
              0.36,
              1,
            ],
          }}
          sx={{
            width: "100%",
            maxWidth: 620,
          }}
        >
          <PaperCard
            sx={{
              px: {
                xs: 3,
                sm: 5,
              },

              py: {
                xs: 4,
                sm: 5,
              },

              textAlign: "center",

              background:
                "rgba(250,247,240,.94)",

              boxShadow:
                "0 22px 55px rgba(63,43,34,.10)",
            }}
          >
            <Typography
              sx={{
                fontSize: ".73rem",

                letterSpacing:
                  ".18em",

                color:
                  "secondary.main",

                mb: 1.5,
              }}
            >
              TREASURE FOUND #01
            </Typography>


            <Typography
              sx={{
                fontFamily:
                  '"Cormorant Garamond", Georgia, serif',

                fontSize: {
                  xs: "2rem",
                  sm: "2.45rem",
                },

                lineHeight: 1,
              }}
            >
              THEN
            </Typography>


            <Typography
              sx={{
                mt: 1.5,

                color:
                  "text.secondary",

                lineHeight: 1.8,
              }}
            >
              You found the first one.
            </Typography>


            <Typography
              sx={{
                mt: 2,

                fontSize: ".8rem",

                fontStyle: "italic",

                color:
                  "text.secondary",
              }}
            >
              The next treasure will be a memory.
            </Typography>


            <Button
              variant="outlined"
              onClick={openMemories}
              sx={{
                mt: 2.5,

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
              FIND IT →
            </Button>
          </PaperCard>
        </MotionBox>
      </Box>
    </ChapterTransition>
  );
}

  return (
    <ChapterTransition>
      <Box
        component="section"
        sx={{
          minHeight: "100dvh",

          display: "grid",

          placeItems: "center",

          px: {
            xs: 2.5,
            sm: 5,
          },

          py: {
            xs: 5,
            sm: 7,
          },
        }}
      >
        <Box
          sx={{
            width: "100%",

            maxWidth: 980,
          }}
        >
          <Stack
            spacing={4}
            alignItems="center"
          >
            {/* ------------------------------------------------ */}
            {/* HEART */}
            {/* ------------------------------------------------ */}

            <DoodleHeart
              size={30}
              sx={{
                color: "secondary.main",
              }}
            />

            {/* ------------------------------------------------ */}
            {/* INTRO COPY */}
            {/* ------------------------------------------------ */}

            <Stack
              spacing={1.2}
              textAlign="center"
              alignItems="center"
            >
              <Typography
                sx={{
                  fontFamily:
                    '"Cormorant Garamond", Georgia, serif',

                  fontSize: {
                    xs: "2.45rem",
                    sm: "3.6rem",
                  },

                  lineHeight: 0.98,

                  fontWeight: 500,
                }}
              >
                I need your help finding something.
              </Typography>

              <Typography
                sx={{
                  maxWidth: 560,

                  color: "text.secondary",

                  lineHeight: 1.8,

                  fontSize: {
                    xs: ".95rem",
                    sm: "1.02rem",
                  },
                }}
              >
                I&apos;ve been looking for it among
                millions of things.
              </Typography>
            </Stack>

            {/* ------------------------------------------------ */}
            {/* SEARCH / TREASURE FIELD */}
            {/* ------------------------------------------------ */}

            <MotionBox
              animate={{
                opacity: found ? 0.55 : 1,

                scale: found ? 0.99 : 1,
              }}
              transition={{
                duration: reduceMotion ? 0 : 0.7,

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
                  position: "relative",

                  width: "100%",

                  minHeight: {
                    xs: 430,
                    sm: 500,
                  },

                  overflow: "hidden",

                  background:
                    "rgba(250,247,240,.58)",
                }}
              >
                {/* -------------------------------------------- */}
                {/* FLOATING FRAGMENTS */}
                {/* -------------------------------------------- */}

                <Box
                  aria-hidden="true"
                  sx={{
                    position: "absolute",

                    inset: 0,

                    opacity: found ? 0.25 : 0.76,

                    filter: "blur(.05px)",

                    transition:
                      "opacity .8s ease",
                  }}
                >
                  {fragments.map((fragment) => (
                    <MotionBox
                      key={`${fragment.word}-${fragment.index}`}
                      initial={
                        reduceMotion
                          ? false
                          : {
                              opacity: 0,

                              scale: 0.96,

                              y: 6,
                            }
                      }
                      animate={{
                        opacity:
                          found
                            ? 0.18
                            : 1,

                        scale: 1,

                        y: 0,
                      }}
                      transition={{
                        duration: 0.75,

                        delay:
                          fragment.delay,

                        ease: "easeOut",
                      }}
                      sx={{
                        position:
                          "absolute",

                        left: fragment.x,

                        top: fragment.y,

                        transform: `translate(-50%, -50%) rotate(${fragment.rotate}deg)`,

                        fontFamily:
                          fragment.index %
                            4 ===
                          0
                            ? '"Cormorant Garamond", Georgia, serif'
                            : '"Inter", sans-serif',

                        fontSize: {
                          xs:
                            fragment.index %
                              5 ===
                            0
                              ? ".92rem"
                              : ".72rem",

                          sm:
                            fragment.index %
                              5 ===
                            0
                              ? "1.02rem"
                              : ".78rem",
                        },

                        color:
                          fragment.index %
                            7 ===
                          0
                            ? "secondary.main"
                            : "text.secondary",

                        opacity:
                          fragment.index %
                              6 ===
                            0
                              ? 0.9
                              : 0.48,

                        whiteSpace:
                          "nowrap",

                        userSelect:
                          "none",
                      }}
                    >
                      {fragment.word}
                    </MotionBox>
                  ))}
                </Box>

                {/* -------------------------------------------- */}
                {/* SEARCH CARD */}
                {/* -------------------------------------------- */}

                <Box
                  sx={{
                    position: "absolute",

                    inset: 0,

                    display: "grid",

                    placeItems: "center",

                    px: {
                      xs: 2,
                      sm: 5,
                    },
                  }}
                >
                  <PaperCard
                    sx={{
                      width: "100%",

                      maxWidth: 590,

                      p: {
                        xs: 2.5,
                        sm: 4,
                      },

                      background:
                        "rgba(250,247,240,.94)",

                      boxShadow:
                        "0 22px 55px rgba(63,43,34,.12)",
                    }}
                  >
                    <Box
                      component="form"
                      onSubmit={submitSearch}
                    >
                      <Stack spacing={2}>
                        {/* ---------------------------------- */}
                        {/* SEARCH TITLE */}
                        {/* ---------------------------------- */}

                        <Typography
                          sx={{
                            fontFamily:
                              '"Cormorant Garamond", Georgia, serif',

                            fontSize:
                              "1.55rem",

                            textAlign:
                              "center",
                          }}
                        >
                          Search for a treasure.
                        </Typography>

                        {/* ---------------------------------- */}
                        {/* INPUT */}
                        {/* ---------------------------------- */}

                        <TextField
                          value={query}
                          onChange={(event) =>
                            setQuery(
                              event.target
                                .value
                            )
                          }
                          placeholder="Try a word..."
                          autoComplete="off"
                          disabled={found}
                          inputProps={{
                            "aria-label":
                              "Search for a treasure",
                          }}
                          InputProps={{
                            startAdornment: (
                              <InputAdornment position="start">
                                <SearchIcon
                                  sx={{
                                    color:
                                      "text.secondary",
                                  }}
                                />
                              </InputAdornment>
                            ),
                          }}
                          sx={{
                            "& .MuiOutlinedInput-root":
                              {
                                backgroundColor:
                                  "rgba(245,239,228,.55)",
                              },
                          }}
                        />

                        {/* ---------------------------------- */}
                        {/* SEARCH BUTTON */}
                        {/* ---------------------------------- */}

                        <Button
                          type="submit"
                          variant="contained"
                          disableElevation
                          disabled={
                            !query.trim() ||
                            found
                          }
                          sx={{
                            backgroundColor:
                              "primary.main",

                            "&:hover": {
                              backgroundColor:
                                "primary.main",
                            },
                          }}
                        >
                          SEARCH →
                        </Button>

                        {/* ---------------------------------- */}
                        {/* HINT */}
                        {/* ---------------------------------- */}

                        {!found && (
                          <Button
                            type="button"
                            variant="text"
                            onClick={useHint}
                            sx={{
                              color:
                                "text.secondary",
                            }}
                          >
                            I&apos;m not sure...
                          </Button>
                        )}

                        {/* ---------------------------------- */}
                        {/* HINT MESSAGE */}
                        {/* ---------------------------------- */}

                        <AnimatePresence>
                          {hintVisible &&
                            !found && (
                              <MotionBox
                                initial={{
                                  opacity: 0,

                                  height: 0,
                                }}
                                animate={{
                                  opacity: 1,

                                  height:
                                    "auto",
                                }}
                                exit={{
                                  opacity: 0,

                                  height: 0,
                                }}
                                sx={{
                                  overflow:
                                    "hidden",
                                }}
                              >
                                <Alert
                                  severity="info"
                                  icon={false}
                                  sx={{
                                    background:
                                      "rgba(231,216,194,.38)",

                                    color:
                                      "text.primary",

                                    border:
                                      "1px solid rgba(63,43,34,.10)",
                                  }}
                                >
                                  Maybe start with
                                  something we
                                  already have.
                                </Alert>
                              </MotionBox>
                            )}
                        </AnimatePresence>

                        {/* ---------------------------------- */}
                        {/* INVALID SEARCH */}
                        {/* ---------------------------------- */}

                        {searched &&
                          !found && (
                            <Fade in>
                              <Box
                                textAlign="center"
                              >
                                <Typography
                                  sx={{
                                    fontSize:
                                      ".84rem",

                                    color:
                                      "text.secondary",

                                    fontStyle:
                                      "italic",
                                  }}
                                >
                                  Not this one.
                                  Keep looking.
                                  ❤️
                                </Typography>
                              </Box>
                            </Fade>
                          )}

                        {/* ---------------------------------- */}
                        {/* EASY DISCOVERY WORDS */}
                        {/* ---------------------------------- */}

                        {!found && (
                          <Stack
                            direction="row"
                            spacing={1}
                            useFlexGap
                            flexWrap="wrap"
                            justifyContent="center"
                            sx={{
                              pt: 0.5,
                            }}
                          >
                            <Chip
                              label="Try: memory"
                              size="small"
                              variant="outlined"
                              onClick={() => {
                                setQuery(
                                  "memory"
                                );

                                setSearched(
                                  false
                                );
                              }}
                            />

                            <Chip
                              label="Try: us"
                              size="small"
                              variant="outlined"
                              onClick={() => {
                                setQuery(
                                  "us"
                                );

                                setSearched(
                                  false
                                );
                              }}
                            />
                          </Stack>
                        )}
                      </Stack>
                    </Box>
                  </PaperCard>
                </Box>
              </PaperCard>
            </MotionBox>

          </Stack>
        </Box>
      </Box>
    </ChapterTransition>
  );
}