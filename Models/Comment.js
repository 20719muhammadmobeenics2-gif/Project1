import mongoose from "mongoose";

const commentSchema = new mongoose.Schema({
  postId: { type: mongoose.Schema.Types.ObjectId, ref: "Post", required: true },
  content: { type: String, required: true },
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  votes: [{ userId: mongoose.Schema.Types.ObjectId, vote: Number }],
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.model("Comment", commentSchema);
