// Import required modules
const path = require("path");
const express = require("express");
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const config = require("./utils/config");
const logger = require("./utils/logger");
const middleware = require("./utils/middleware");
const blogsRouter = require("./controllers/blogs");
const usersRouter = require("./controllers/users");
const loginRouter = require("./controllers/login");
const User = require("./models/user");

// Create an Express application
const app = express();

const ensureDeveloperUser = async () => {
  const existingUser = await User.findOne({ username: "developer" });

  if (!existingUser) {
    const passwordHash = await bcrypt.hash("kase133246557", 10);
    await User.create({
      username: "developer",
      name: "Developer",
      passwordHash,
    });
    logger.info("created default developer user");
  }
};

// Connect to MongoDB using URI from config
logger.info("connecting to", config.MONGODB_URI);

mongoose
  .connect(config.MONGODB_URI, { family: 4 })
  .then(async () => {
    logger.info("connected to MongoDB");
    await ensureDeveloperUser();
  })
  .catch((error) => {
    logger.error("error connection to MongoDB:", error.message);
  });

// Middleware for serving the frontend production build and parsing JSON
app.use(express.static(path.join(__dirname, "frontend", "dist")));

// Parse incoming request bodies before route handlers run.
app.use(express.json());
app.use(middleware.requestLogger);
// Extract token before routers so protected routes can verify request.token.
app.use(middleware.tokenExtractor);

// Register the blogs API router - userExtractor runs only for /api/blogs routes
// so GET /api/blogs works without a token (user will be null for public reads).
app.use("/api/blogs", middleware.userExtractor, blogsRouter);

// Register the users API router
app.use("/api/users", usersRouter);

// Register the login API router
// Clients use this endpoint to exchange username/password for a JWT.
app.use("/api/login", loginRouter);

// Serve the frontend app for any unknown non-API route.
app.get("*", (request, response) => {
  response.sendFile(path.join(__dirname, "frontend", "dist", "index.html"));
});

// Error-related middleware is registered last so it can catch route failures.
app.use(middleware.unknownEndpoint);
app.use(middleware.errorHandler);

// Export the Express app for use in index.js
module.exports = app;
