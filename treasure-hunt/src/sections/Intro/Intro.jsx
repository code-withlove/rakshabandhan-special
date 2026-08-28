import React, { useState } from "react";

import {
  Box,
  Button,
  Stack,
  Typography,
} from "@mui/material";

import {
  motion,
  useReducedMotion,
} from "framer-motion";

import DoodleHeart from "../../components/Doodle/DoodleHeart";
import PaperCard from "../../components/PaperCard/PaperCard";

import SearchChapter from "../Search/SearchChapter";

const MotionBox = motion.create(Box);

export default function Intro() {
  const [entered, setEntered] = useState(false);

  const reduceMotion = useReducedMotion();

  /*
   * Once ENTER is pressed, we move directly into
   * Chapter 1 — The Search.
   */

  if (entered) {
    return <SearchChapter />;
  }

  return (
    <Box
      sx={{
        minHeight: "100dvh",

        display: "grid",

        placeItems: "center",

        px: {
          xs: 3,
          sm: 5,
        },

        py: 5,
      }}
    >
      <MotionBox
        initial={
          reduceMotion
            ? false
            : {
                opacity: 0,
                y: 16,
              }
        }
        animate={{
          opacity: 1,
          y: 0,
        }}
        transition={{
          duration: 1.15,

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
          textAlign: "center",
        }}
      >
        <DoodleHeart
          size={38}
          sx={{
            color: "secondary.main",
            mb: 4,
          }}
        />

        <PaperCard
          sx={{
            px: {
              xs: 3,
              sm: 6,
            },

            py: {
              xs: 5,
              sm: 7,
            },
          }}
        >
          <Stack
            spacing={2.2}
            alignItems="center"
          >
            <Typography
              sx={{
                fontFamily:
                  '"Cormorant Garamond", Georgia, serif',

                fontSize: {
                  xs: "2.35rem",
                  sm: "3.1rem",
                },

                lineHeight: 1,

                fontWeight: 500,
              }}
            >
              Hey, you. ❤️
            </Typography>

            <Typography
              sx={{
                maxWidth: 390,

                fontSize: {
                  xs: "0.98rem",
                  sm: "1.05rem",
                },

                lineHeight: 1.8,

                color: "text.secondary",
              }}
            >
              I made this little place for you.
            </Typography>

            <Typography
              sx={{
                fontSize: "0.92rem",

                fontStyle: "italic",

                color: "text.secondary",
              }}
            >
              Take your time.
            </Typography>

            <Button
              variant="outlined"
              color="primary"
              onClick={() => setEntered(true)}
              sx={{
                mt: 1.5,

                borderColor:
                  "rgba(63,43,34,.32)",

                "&:hover": {
                  borderColor:
                    "primary.main",

                  backgroundColor:
                    "rgba(63,43,34,.04)",
                },
              }}
            >
              ENTER →
            </Button>
          </Stack>
        </PaperCard>
      </MotionBox>
    </Box>
  );
}