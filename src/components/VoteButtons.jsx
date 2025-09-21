import React, { useState } from "react";

export default function VoteButtons({ upvotes = 0, downvotes = 0, onVote, disabled = false }) {
  const [up, setUp] = useState(upvotes);
  const [down, setDown] = useState(downvotes);
  const [voted, setVoted] = useState(null); // "up", "down", or null

  // Update local state when props change
  React.useEffect(() => {
    setUp(upvotes);
    setDown(downvotes);
  }, [upvotes, downvotes]);

  const handleUpvote = () => {
    if (disabled || voted === "up") return; // already upvoted
    if (voted === "down") {
      setDown(down - 1); // remove old downvote
    }
    setUp(up + 1);
    setVoted("up");
    if (onVote) onVote(1);
  };

  const handleDownvote = () => {
    if (disabled || voted === "down") return; // already downvoted
    if (voted === "up") {
      setUp(up - 1); // remove old upvote
    }
    setDown(down + 1);
    setVoted("down");
    if (onVote) onVote(-1);
  };

  return (
    <div className="flex items-center gap-3">
      <button
        onClick={handleUpvote}
        disabled={disabled}
        className={`flex items-center gap-2 px-3 py-2 rounded-lg transition-all ${
          voted === "up"
            ? "bg-green-500 text-white shadow-md"
            : disabled
            ? "bg-gray-100 text-gray-400 cursor-not-allowed"
            : "bg-green-100 text-green-700 hover:bg-green-200 hover:shadow-sm"
        }`}
      >
        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
          <path fillRule="evenodd" d="M14.707 12.707a1 1 0 01-1.414 0L10 9.414l-3.293 3.293a1 1 0 01-1.414-1.414l4-4a1 1 0 011.414 0l4 4a1 1 0 010 1.414z" clipRule="evenodd" />
        </svg>
        <span className="font-semibold">{up}</span>
      </button>

      <button
        onClick={handleDownvote}
        disabled={disabled}
        className={`flex items-center gap-2 px-3 py-2 rounded-lg transition-all ${
          voted === "down"
            ? "bg-red-500 text-white shadow-md"
            : disabled
            ? "bg-gray-100 text-gray-400 cursor-not-allowed"
            : "bg-red-100 text-red-700 hover:bg-red-200 hover:shadow-sm"
        }`}
      >
        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
          <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
        </svg>
        <span className="font-semibold">{down}</span>
      </button>
    </div>
  );
}
