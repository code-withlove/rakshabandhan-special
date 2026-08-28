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

app.use(cors());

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