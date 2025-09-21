import mongoose from "mongoose";

const postSchema = new mongoose.Schema({
  title: { type: String, required: true },
  content: { type: String, required: true },
  tags: [String],
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  votes: [{ userId: mongoose.Schema.Types.ObjectId, vote: Number }],
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.model("Post", postSchema);
