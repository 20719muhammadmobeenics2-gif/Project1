import express from "express";
import Comment from "../models/Comment.js";
import User from "../models/User.js";
import { authMiddleware } from "../middleware/authMiddleware.js";

const router = express.Router();

// Add comment
router.post("/:postId", authMiddleware, async (req, res) => {
  const { content } = req.body;
  const comment = await Comment.create({
    content,
    postId: req.params.postId,
    userId: req.user.id,
  });
  res.json(comment);
});

// Vote on comment
router.post("/:id/vote", authMiddleware, async (req, res) => {
  const { vote } = req.body;
  const comment = await Comment.findById(req.params.id);
  if (!comment) return res.status(404).json({ message: "Comment not found" });

  comment.votes = comment.votes.filter(
    (v) => v.userId.toString() !== req.user.id
  );
  comment.votes.push({ userId: req.user.id, vote });
  await comment.save();

  const commentOwner = await User.findById(comment.userId);
  if (vote === 1) commentOwner.score += 5;
  else commentOwner.score -= 2;
  await commentOwner.save();

  res.json(comment);
});

export default router;
