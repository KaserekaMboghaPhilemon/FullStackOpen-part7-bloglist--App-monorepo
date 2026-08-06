const express = require("express");
const jwt = require("jsonwebtoken");
const User = require("../models/user");
const loginRouter = express.Router();

loginRouter.post("/", async (req, res, next) => {
  try {
    const { username } = req.body;
    const user = await User.findOne({ username });

    if (!user) {
      return res.status(401).json({ error: "invalid username" });
    }

    const token = jwt.sign({ username }, process.env.SECRET || "secret", {
      expiresIn: "1h",
    });

    res.json({
      token,
      username: user.username,
      name: user.name || user.username,
    });
  } catch (error) {
    next(error);
  }
});

module.exports = loginRouter;
