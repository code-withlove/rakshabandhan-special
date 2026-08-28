import React, {
  useEffect,
  useState,
} from "react";

import {
  Box,
  Button,
  CircularProgress,
  IconButton,
  Paper,
  Stack,
  Switch,
  TextField,
  Typography,
} from "@mui/material";

import AddRoundedIcon from "@mui/icons-material/AddRounded";
import DeleteOutlineRoundedIcon from "@mui/icons-material/DeleteOutlineRounded";
import EditRoundedIcon from "@mui/icons-material/EditRounded";
import SaveRoundedIcon from "@mui/icons-material/SaveRounded";
import CloseRoundedIcon from "@mui/icons-material/CloseRounded";

import ChapterTransition from "../../components/ChapterTransition/ChapterTransition";
import WishlistAccess from "./WishlistAccess";

import {
  createWish,
  deleteWish,
  getWishlist,
  updateWish,
} from "../../services/wishlistService";


const emptyForm = {
  title: "",
  description: "",
  priority: 1,
};


function WishlistManagerContent() {
  const [wishes, setWishes] = useState([]);

  const [loading, setLoading] = useState(true);

  const [saving, setSaving] = useState(false);

  const [error, setError] = useState("");

  const [form, setForm] = useState(
    emptyForm
  );

  const [editingId, setEditingId] =
    useState(null);

  const [showForm, setShowForm] =
    useState(false);


  /* =====================================
     LOAD WISHLIST
  ====================================== */

  const loadWishlist = async () => {
    try {
      setLoading(true);
      setError("");

      const data = await getWishlist();

      setWishes(data);
    } catch (error) {
      console.error(
        "Failed to load wishlist:",
        error
      );

      setError(
        "Failed to load the wishlist."
      );
    } finally {
      setLoading(false);
    }
  };


  useEffect(() => {
    loadWishlist();
  }, []);


  /* =====================================
     FORM CHANGE
  ====================================== */

  const handleChange = (event) => {
    const {
      name,
      value,
    } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  };


  /* =====================================
     OPEN CREATE FORM
  ====================================== */

  const handleAddWish = () => {
    setEditingId(null);

    setForm(emptyForm);

    setShowForm(true);
  };


  /* =====================================
     OPEN EDIT FORM
  ====================================== */

  const handleEditWish = (wish) => {
    setEditingId(wish._id);

    setForm({
      title: wish.title || "",

      description:
        wish.description || "",

      priority:
        wish.priority || 1,
    });

    setShowForm(true);
  };


  /* =====================================
     CANCEL FORM
  ====================================== */

  const handleCancel = () => {
    setEditingId(null);

    setForm(emptyForm);

    setShowForm(false);
  };


  /* =====================================
     SAVE WISH
  ====================================== */

  const handleSubmit = async (
    event
  ) => {
    event.preventDefault();

    if (!form.title.trim()) {
      return;
    }

    try {
      setSaving(true);
      setError("");

      if (editingId) {
        const updatedWish =
          await updateWish(
            editingId,
            {
              title: form.title,
              description:
                form.description,
              priority:
                Number(form.priority),
            }
          );

        setWishes((previous) =>
          previous
            .map((wish) =>
              wish._id === editingId
                ? updatedWish
                : wish
            )
            .sort(
              (a, b) =>
                a.priority -
                b.priority
            )
        );
      } else {
        const newWish =
          await createWish({
            title: form.title,
            description:
              form.description,
            priority:
              Number(form.priority),
          });

        setWishes((previous) =>
          [...previous, newWish].sort(
            (a, b) =>
              a.priority -
              b.priority
          )
        );
      }

      handleCancel();
    } catch (error) {
      console.error(
        "Failed to save wish:",
        error
      );

      setError(
        "Failed to save the wish."
      );
    } finally {
      setSaving(false);
    }
  };


  /* =====================================
     DELETE WISH
  ====================================== */

  const handleDeleteWish = async (
    id
  ) => {
    const confirmed =
      window.confirm(
        "Are you sure you want to delete this wish?"
      );

    if (!confirmed) {
      return;
    }

    try {
      setError("");

      await deleteWish(id);

      setWishes((previous) =>
        previous.filter(
          (wish) =>
            wish._id !== id
        )
      );
    } catch (error) {
      console.error(
        "Failed to delete wish:",
        error
      );

      setError(
        "Failed to delete the wish."
      );
    }
  };


  /* =====================================
     TOGGLE COMPLETED
  ====================================== */

  const handleToggleCompleted = async (
    wish
  ) => {
    try {
      setError("");

      const updatedWish =
        await updateWish(
          wish._id,
          {
            isCompleted:
              !wish.isCompleted,
          }
        );

      setWishes((previous) =>
        previous.map((item) =>
          item._id === wish._id
            ? updatedWish
            : item
        )
      );
    } catch (error) {
      console.error(
        "Failed to update wish:",
        error
      );

      setError(
        "Failed to update the wish."
      );
    }
  };


  return (
    <ChapterTransition>
      <Box
        sx={{
          minHeight: "100dvh",

          px: {
            xs: 2,
            sm: 4,
          },

          py: {
            xs: 4,
            sm: 7,
          },
        }}
      >
        <Box
          sx={{
            maxWidth: 1000,

            mx: "auto",
          }}
        >
          <Stack
            spacing={4}
          >

            {/* =========================
                HEADER
            ========================== */}

            <Stack
              direction={{
                xs: "column",
                sm: "row",
              }}
              justifyContent="space-between"
              alignItems={{
                xs: "flex-start",
                sm: "center",
              }}
              spacing={2}
            >
              <Box>
                <Typography
                  sx={{
                    fontSize:
                      ".72rem",

                    letterSpacing:
                      ".18em",

                    color:
                      "secondary.main",

                    mb: 1,
                  }}
                >
                  PRIVATE SPACE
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
                  Wishlist Manager
                </Typography>

                <Typography
                  sx={{
                    mt: 1,

                    color:
                      "text.secondary",
                  }}
                >
                  Add and manage her wishes.
                  Everything is saved
                  permanently.
                </Typography>
              </Box>


              <Button
                variant="contained"
                startIcon={
                  <AddRoundedIcon />
                }
                onClick={handleAddWish}
              >
                ADD WISH
              </Button>
            </Stack>


            {/* =========================
                ERROR
            ========================== */}

            {error && (
              <Paper
                sx={{
                  p: 2,

                  borderRadius: 2,
                }}
              >
                <Typography
                  color="error"
                >
                  {error}
                </Typography>
              </Paper>
            )}


            {/* =========================
                FORM
            ========================== */}

            {showForm && (
              <Paper
                component="form"
                onSubmit={handleSubmit}
                sx={{
                  p: {
                    xs: 2.5,
                    sm: 4,
                  },

                  borderRadius: 3,
                }}
              >
                <Stack
                  spacing={3}
                >
                  <Stack
                    direction="row"
                    justifyContent="space-between"
                    alignItems="center"
                  >
                    <Typography
                      variant="h6"
                    >
                      {editingId
                        ? "Edit Wish"
                        : "Add a New Wish"}
                    </Typography>

                    <IconButton
                      onClick={
                        handleCancel
                      }
                    >
                      <CloseRoundedIcon />
                    </IconButton>
                  </Stack>


                  <TextField
                    label="Wish title"
                    name="title"
                    value={form.title}
                    onChange={
                      handleChange
                    }
                    required
                    fullWidth
                  />


                  <TextField
                    label="Description"
                    name="description"
                    value={
                      form.description
                    }
                    onChange={
                      handleChange
                    }
                    multiline
                    minRows={4}
                    fullWidth
                  />


                  <TextField
                    label="Priority"
                    name="priority"
                    type="number"
                    value={
                      form.priority
                    }
                    onChange={
                      handleChange
                    }
                    inputProps={{
                      min: 1,
                    }}
                    fullWidth
                  />


                  <Stack
                    direction="row"
                    spacing={2}
                    justifyContent="flex-end"
                  >
                    <Button
                      variant="outlined"
                      onClick={
                        handleCancel
                      }
                      disabled={saving}
                    >
                      CANCEL
                    </Button>

                    <Button
                      type="submit"
                      variant="contained"
                      startIcon={
                        <SaveRoundedIcon />
                      }
                      disabled={
                        saving ||
                        !form.title.trim()
                      }
                    >
                      {saving
                        ? "SAVING..."
                        : editingId
                        ? "UPDATE WISH"
                        : "SAVE WISH"}
                    </Button>
                  </Stack>
                </Stack>
              </Paper>
            )}


            {/* =========================
                LOADING
            ========================== */}

            {loading && (
              <Stack
                alignItems="center"
                sx={{
                  py: 8,
                }}
              >
                <CircularProgress />
              </Stack>
            )}


            {/* =========================
                EMPTY
            ========================== */}

            {!loading &&
              wishes.length === 0 && (
                <Paper
                  sx={{
                    p: 6,

                    textAlign:
                      "center",

                    borderRadius: 3,
                  }}
                >
                  <Typography
                    variant="h6"
                  >
                    No wishes yet.
                  </Typography>

                  <Typography
                    sx={{
                      mt: 1,

                      color:
                        "text.secondary",
                    }}
                  >
                    Add the first wish.
                  </Typography>
                </Paper>
              )}


            {/* =========================
                WISH LIST
            ========================== */}

            {!loading &&
              wishes.map(
                (wish, index) => (
                  <Paper
                    key={wish._id}
                    sx={{
                      p: {
                        xs: 2.5,
                        sm: 3,
                      },

                      borderRadius: 3,
                    }}
                  >
                    <Stack
                      direction={{
                        xs: "column",
                        sm: "row",
                      }}
                      spacing={2}
                      justifyContent="space-between"
                    >

                      <Box
                        sx={{
                          flex: 1,
                        }}
                      >
                        <Typography
                          sx={{
                            fontSize:
                              ".68rem",

                            letterSpacing:
                              ".15em",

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

                          {" • PRIORITY "}

                          {wish.priority}
                        </Typography>


                        <Typography
                          variant="h6"
                          sx={{
                            mt: 1,

                            textDecoration:
                              wish.isCompleted
                                ? "line-through"
                                : "none",
                          }}
                        >
                          {wish.title}
                        </Typography>


                        {wish.description && (
                          <Typography
                            sx={{
                              mt: 1,

                              color:
                                "text.secondary",

                              lineHeight:
                                1.7,
                            }}
                          >
                            {
                              wish.description
                            }
                          </Typography>
                        )}
                      </Box>


                      <Stack
                        direction="row"
                        alignItems="center"
                        spacing={0.5}
                      >
                        <Switch
                          checked={
                            Boolean(
                              wish.isCompleted
                            )
                          }
                          onChange={() =>
                            handleToggleCompleted(
                              wish
                            )
                          }
                        />

                        <IconButton
                          onClick={() =>
                            handleEditWish(
                              wish
                            )
                          }
                        >
                          <EditRoundedIcon />
                        </IconButton>

                        <IconButton
                          color="error"
                          onClick={() =>
                            handleDeleteWish(
                              wish._id
                            )
                          }
                        >
                          <DeleteOutlineRoundedIcon />
                        </IconButton>
                      </Stack>

                    </Stack>
                  </Paper>
                )
              )}

          </Stack>
        </Box>
      </Box>
    </ChapterTransition>
  );
}

export default function WishlistManager() {
  const [isUnlocked, setIsUnlocked] =
    useState(false);

  if (!isUnlocked) {
    return (
      <WishlistAccess
        onUnlocked={() =>
          setIsUnlocked(true)
        }
      />
    );
  }

  return <WishlistManagerContent />;
}