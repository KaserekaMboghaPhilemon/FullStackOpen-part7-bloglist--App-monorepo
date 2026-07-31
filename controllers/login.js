const express = require("express");
const jwt = require("jsonwebtoken");
const loginRouter = express.Router();

loginRouter.post("/", (req, res) => {
  const { username } = req.body;
  const token = jwt.sign({ username }, process.env.SECRET || "secret", {
    expiresIn: "1h",
  });
  res.json({ token });
});

module.exports = loginRouter;
