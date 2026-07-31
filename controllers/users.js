const express = require("express");
const User = require("../models/user");
const usersRouter = express.Router();

usersRouter.post("/", async (req, res, next) => {
  try {
    const body = req.body;
    const user = new User(body);
    const saved = await user.save();
    res.status(201).json(saved);
  } catch (error) {
    next(error);
  }
});

module.exports = usersRouter;
