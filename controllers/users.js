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

usersRouter.get("/", async (req, res, next) => {
  try {
    const Blog = require("../models/blog");
    const users = await User.find({});

    const usersWithBlogs = await Promise.all(
      users.map(async (u) => {
        const blogs = await Blog.find({ user: u._id });
        return { ...u.toJSON(), blogs };
      }),
    );

    res.json(usersWithBlogs);
  } catch (error) {
    next(error);
  }
});

module.exports = usersRouter;
