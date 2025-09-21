import React from "react";
import Comment from "./Comment";

export default function CommentList({ comments }) {
  if (!comments || comments.length === 0) return <div>No comments yet.</div>;
  return (
    <div className="mt-2 space-y-2">
      {comments.map((c) => (
        <Comment key={c.id} author={c.author} text={c.text} date={c.date} />
      ))}
    </div>
  );
}
