import express from "express";
import Post from "../models/Post.js";
import User from "../models/User.js";
import { authMiddleware } from "../middleware/authMiddleware.js";

const router = express.Router();

// ------------------------------
// Get all posts
// ------------------------------
router.get("/", async (req, res) => {
  try {
    const posts = await Post.find()
      .populate("userId", "username avatar")
      .sort({ createdAt: -1 });

    res.json(posts);
  } catch (error) {
    console.error("Get Posts Error:", error);
    res.status(500).json({ message: "Server error" });
  }
});

// ------------------------------
// Create a post
// ------------------------------
router.post("/", authMiddleware, async (req, res) => {
  try {
    const { title, content, tags } = req.body;

    if (!title || !content) {
      return res
        .status(400)
        .json({ message: "Title and content are required" });
    }

    const post = await Post.create({
      title,
      content,
      tags: Array.isArray(tags) ? tags : [], // ensure tags is an array
      userId: req.user.id,
    });

    res.status(201).json(post);
  } catch (error) {
    console.error("Create Post Error:", error);
    res.status(500).json({ message: "Server error" });
  }
});

// ------------------------------
// Vote on post
// ------------------------------
router.post("/:id/vote", authMiddleware, async (req, res) => {
  try {
    const { vote } = req.body; // must be 1 or -1
    if (![1, -1].includes(vote)) {
      return res.status(400).json({ message: "Vote must be 1 or -1" });
    }

    const post = await Post.findById(req.params.id);
    if (!post) return res.status(404).json({ message: "Post not found" });

    // Remove previous vote by this user
    post.votes = post.votes.filter((v) => v.userId.toString() !== req.user.id);
    post.votes.push({ userId: req.user.id, vote });
    await post.save();

    // Update post owner's score
    const postOwner = await User.findById(post.userId);
    if (postOwner) {
      postOwner.score += vote === 1 ? 10 : -2;
      await postOwner.save();
    }

    res.json(post);
  } catch (error) {
    console.error("Vote Error:", error);
    res.status(500).json({ message: "Server error" });
  }
});

// ------------------------------
// Update post
// ------------------------------
router.put("/:id", authMiddleware, async (req, res) => {
  try {
    const { title, content, tags } = req.body;
    const post = await Post.findById(req.params.id);
    if (!post) return res.status(404).json({ message: "Post not found" });

    const user = await User.findById(req.user.id);
    const isOwner = post.userId.toString() === req.user.id;
    const isAdmin = user?.role === "admin";

    if (!isOwner && !isAdmin) {
      return res
        .status(403)
        .json({ message: "Not authorized to edit this post" });
    }

    // Update fields if provided
    post.title = title || post.title;
    post.content = content || post.content;
    post.tags = Array.isArray(tags) ? tags : post.tags;

    await post.save();
    res.json(post);
  } catch (error) {
    console.error("Update Post Error:", error);
    res.status(500).json({ message: "Server error" });
  }
});

// ------------------------------
// Delete post
// ------------------------------
router.delete("/:id", authMiddleware, async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) return res.status(404).json({ message: "Post not found" });

    const user = await User.findById(req.user.id);
    const isOwner = post.userId.toString() === req.user.id;
    const isAdmin = user?.role === "admin";

    if (!isOwner && !isAdmin) {
      return res
        .status(403)
        .json({ message: "Not authorized to delete this post" });
    }

    await Post.findByIdAndDelete(req.params.id);
    res.json({ message: "Post deleted successfully" });
  } catch (error) {
    console.error("Delete Post Error:", error);
    res.status(500).json({ message: "Server error" });
  }
});

export default router;
