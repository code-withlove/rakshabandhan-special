import express from "express";
import cors from "cors";
import dotenv from "dotenv";

import connectDB from "./config/db.js";
import wishlistRoutes from "./routes/wishlistRoutes.js";

dotenv.config();

const app = express();


/* =========================================
   MIDDLEWARE
========================================= */

app.use(
  cors({
    origin: [
      "http://localhost:5173",

      "https://our-rakshabandhan-special.netlify.app",
    ],

    methods: [
      "GET",
      "POST",
      "PUT",
      "DELETE",
    ],

    allowedHeaders: [
      "Content-Type",
    ],
  })
);

app.use(express.json());


/* =========================================
   ROUTES
========================================= */

app.use(
  "/api/wishlist",
  wishlistRoutes
);

app.get("/", (req, res) => {
  res.json({
    success: true,
    message:
      "Raksha Bandhan backend is running ❤️",
  });
});


/* =========================================
   START SERVER
========================================= */

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  await connectDB();

  app.listen(PORT, () => {
    console.log(
      `Server running on port ${PORT}`
    );
  });
};

startServer();