const express = require("express");
const Blog = require("../models/blog");
const blogsRouter = express.Router();

blogsRouter.get("/", async (req, res) => {
  const blogs = await Blog.find({}).populate("user", { username: 1, name: 1 });
  res.json(blogs);
});

blogsRouter.post("/", async (req, res, next) => {
  try {
    const body = req.body;
    const blog = new Blog(body);
    const saved = await blog.save();
    res.status(201).json(saved);
  } catch (error) {
    next(error);
  }
});

module.exports = blogsRouter;
