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

blogsRouter.put("/:id", async (req, res, next) => {
  try {
    const updatedFields = {
      likes: req.body.likes,
      title: req.body.title,
      author: req.body.author,
      url: req.body.url,
    };

    const updatedBlog = await Blog.findByIdAndUpdate(
      req.params.id,
      updatedFields,
      {
        new: true,
        runValidators: true,
        context: "query",
      },
    ).populate("user", { username: 1, name: 1 });

    if (updatedBlog) {
      res.json(updatedBlog);
    } else {
      res.status(404).end();
    }
  } catch (error) {
    next(error);
  }
});

blogsRouter.post("/:id/comments", async (req, res, next) => {
  try {
    const { comment } = req.body;
    const updatedBlog = await Blog.findByIdAndUpdate(
      req.params.id,
      { $push: { comments: comment } },
      {
        new: true,
        runValidators: true,
        context: "query",
      },
    ).populate("user", { username: 1, name: 1 });

    if (updatedBlog) {
      res.status(201).json(updatedBlog);
    } else {
      res.status(404).end();
    }
  } catch (error) {
    next(error);
  }
});

blogsRouter.delete("/:id", async (req, res, next) => {
  try {
    await Blog.findByIdAndRemove(req.params.id);
    res.status(204).end();
  } catch (error) {
    next(error);
  }
});

module.exports = blogsRouter;
