const path = require("path");
const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const morgan = require("morgan");
const config = require("./utils/config");

const blogsRouter = require("./controllers/blogs");
const usersRouter = require("./controllers/users");
const loginRouter = require("./controllers/login");
const { unknownEndpoint, errorHandler } = require("./utils/middleware");

const app = express();

// Connect to MongoDB (do not overwrite MONGODB_URI; read from environment)
const mongoUrl = config.MONGODB_URI;
if (!mongoUrl) {
  console.warn(
    "Warning: MONGODB_URI is not defined. Please set it in .env (use your Atlas URI).",
  );
} else {
  // mongoose v7+ does not accept useNewUrlParser/useUnifiedTopology options
  mongoose
    .connect(mongoUrl)
    .then(() => {
      console.log("connected to MongoDB");
    })
    .catch((err) => {
      console.error("error connecting to MongoDB:", err.message);
    });
}

app.use(cors());
app.use(express.json());
app.use(morgan("dev"));

// --- API routes (these take precedence) ---
app.use("/api/blogs", blogsRouter);
app.use("/api/users", usersRouter);
app.use("/api/login", loginRouter);

// --- Serve frontend production files ---
app.use(express.static(path.resolve(__dirname, "frontend", "dist")));

// Fallback for client-side routing (React Router)
// Serve index.html for non-API requests so React Router can handle client-side routes.
app.use((req, res, next) => {
  if (req.path.startsWith("/api")) return next();
  res.sendFile(path.resolve(__dirname, "frontend", "dist", "index.html"));
});

// Error handlers (should be registered after routes)
app.use(unknownEndpoint);
app.use(errorHandler);

module.exports = app;
