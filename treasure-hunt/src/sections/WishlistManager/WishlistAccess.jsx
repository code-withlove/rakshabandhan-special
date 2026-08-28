import React, { useState } from "react";

import {
  Box,
  Button,
  Paper,
  Stack,
  TextField,
  Typography,
} from "@mui/material";

import LockOutlinedIcon from "@mui/icons-material/LockOutlined";

import ChapterTransition from "../../components/ChapterTransition/ChapterTransition";

import {
  verifyWishlistAccess,
} from "../../services/wishlistService";


export default function WishlistAccess({
  onUnlocked,
}) {
  const [answer, setAnswer] =
    useState("");

  const [loading, setLoading] =
    useState(false);

  const [error, setError] =
    useState("");


  const handleSubmit = async (
    event
  ) => {
    event.preventDefault();

    if (!answer.trim()) {
      setError(
        "Please enter your answer."
      );

      return;
    }

    try {
      setLoading(true);
      setError("");

      await verifyWishlistAccess(
        answer
      );

      onUnlocked();
    } catch (error) {
      console.error(
        "Wishlist access error:",
        error
      );

      setError(
        error.response?.data?.message ||
          "That's not the right answer."
      );
    } finally {
      setLoading(false);
    }
  };


  return (
    <ChapterTransition>
      <Box
        sx={{
          minHeight: "100dvh",

          display: "flex",

          alignItems: "center",

          justifyContent: "center",

          px: 2.5,

          py: 5,
        }}
      >
        <Paper
          component="form"
          onSubmit={handleSubmit}
          elevation={0}
          sx={{
            width: "100%",
            maxWidth: 520,

            p: {
              xs: 3,
              sm: 5,
            },

            borderRadius: 4,

            textAlign: "center",

            background:
              "rgba(250,247,240,.88)",

            boxShadow:
              "0 25px 70px rgba(63,43,34,.12)",
          }}
        >
          <Stack
            spacing={3}
            alignItems="center"
          >
            <Box
              sx={{
                width: 58,
                height: 58,

                borderRadius: "50%",

                display: "flex",

                alignItems: "center",

                justifyContent: "center",

                background:
                  "rgba(72,46,132,.08)",
              }}
            >
              <LockOutlinedIcon
                sx={{
                  fontSize: 28,

                  color:
                    "primary.main",
                }}
              />
            </Box>


            <Stack spacing={1}>
              <Typography
                sx={{
                  fontSize:
                    ".7rem",

                  letterSpacing:
                    ".2em",

                  color:
                    "secondary.main",
                }}
              >
                A LITTLE PRIVATE SPACE
              </Typography>


              <Typography
                sx={{
                  fontFamily:
                    '"Cormorant Garamond", Georgia, serif',

                  fontSize: {
                    xs: "2.6rem",
                    sm: "3.5rem",
                  },

                  lineHeight: 1,
                }}
              >
                Your Wishlist
              </Typography>


              <Typography
                sx={{
                  color:
                    "text.secondary",

                  lineHeight: 1.8,

                  mt: 1,
                }}
              >
                This little space belongs
                to you.
              </Typography>

              <Typography
                sx={{
                  color:
                    "text.secondary",

                  lineHeight: 1.8,
                }}
              >
                Answer one little question
                to unlock it. ❤️
              </Typography>
            </Stack>


            {/* CHANGE THIS QUESTION */}
            <Typography
              sx={{
                fontWeight: 600,

                fontSize: {
                  xs: "1rem",
                  sm: "1.1rem",
                },
              }}
            >
              What is the answer to our
              little secret?
            </Typography>


            <TextField
              fullWidth
              label="Your answer"
              value={answer}
              onChange={(event) => {
                setAnswer(
                  event.target.value
                );

                if (error) {
                  setError("");
                }
              }}
              disabled={loading}
              autoFocus
              error={Boolean(error)}
              helperText={error}
              onKeyDown={(event) => {
                if (
                  event.key === "Enter"
                ) {
                  handleSubmit(event);
                }
              }}
            />


            <Button
              type="submit"
              variant="contained"
              disabled={
                loading ||
                !answer.trim()
              }
              sx={{
                minWidth: 220,
              }}
            >
              {loading
                ? "CHECKING..."
                : "UNLOCK MY WISHLIST"}
            </Button>

          </Stack>
        </Paper>
      </Box>
    </ChapterTransition>
  );
}