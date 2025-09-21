import React, { useState, useContext } from "react";
import { Link } from "react-router-dom";
import VoteButtons from "./VoteButtons";
import Tag from "./Tag";
import UserAvatar from "./UserAvatar";
import { api } from "../utils/api";
import { AuthContext } from "../context/AuthContext";

export default function PostCard({ post, onVote, onDelete }) {
  const { user } = useContext(AuthContext);
  const [isVoting, setIsVoting] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  const handleVote = async (vote) => {
    if (isVoting) return;
    setIsVoting(true);

    try {
      await api.votePost(post._id, vote);
      if (onVote) onVote(post._id, vote);
    } catch (error) {
      console.error("Failed to vote:", error);
      alert("Failed to vote. Please try again.");
    } finally {
      setIsVoting(false);
    }
  };

  const upvotes = Array.isArray(post.votes)
    ? post.votes.filter((v) => v.vote === 1).length
    : 0;
  const downvotes = Array.isArray(post.votes)
    ? post.votes.filter((v) => v.vote === -1).length
    : 0;
  const commentCount = post.comments?.length || 0;

  // Check permissions
  const isOwner = user && post.userId?._id === user.id;
  const isAdmin = user && user.role === "admin";
  const canEdit = isOwner || isAdmin;
  const canDelete = isOwner || isAdmin;

  const handleDelete = async () => {
    if (!canDelete || isDeleting) return;

    const confirmed = window.confirm(
      "Are you sure you want to delete this post? This action cannot be undone."
    );
    if (!confirmed) return;

    setIsDeleting(true);
    try {
      await api.deletePost(post._id);
      if (onDelete) onDelete(post._id);
    } catch (error) {
      console.error("Failed to delete post:", error);
      alert("Failed to delete post. Please try again.");
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-200 p-6 mb-6 border border-gray-100">
      {/* Header: Author + Date */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <UserAvatar
            src={post.userId?.avatar}
            alt={post.userId?.username}
            size={10}
          />
          <div>
            <p className="font-semibold text-gray-900">
              {post.userId?.username}
            </p>
            <p className="text-sm text-gray-500">
              {new Date(post.createdAt).toLocaleDateString()}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <div className="text-sm text-gray-500">
            Score: {post.userId?.score || 0}
          </div>
          {canEdit && (
            <div className="flex gap-2">
              <Link
                to={`/edit/${post._id}`}
                className="text-blue-600 hover:text-blue-800 text-sm font-medium"
              >
                Edit
              </Link>
              {canDelete && (
                <button
                  onClick={handleDelete}
                  disabled={isDeleting}
                  className="text-red-600 hover:text-red-800 text-sm font-medium disabled:opacity-50"
                >
                  {isDeleting ? "Deleting..." : "Delete"}
                </button>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Title */}
      <h2 className="text-xl font-bold text-gray-900 mb-3 hover:text-blue-600 transition-colors">
        <Link to={`/post/${post._id}`} className="hover:underline">
          {post.title}
        </Link>
      </h2>

      {/* Content Preview */}
      <p className="text-gray-700 mb-4 line-clamp-3">
        {post.content.length > 200
          ? `${post.content.substring(0, 200)}...`
          : post.content}
      </p>

      {/* Tags */}
      {post.tags && post.tags.length > 0 && (
        <div className="flex flex-wrap gap-2 mb-4">
          {post.tags.map((tag, index) => (
            <Tag key={index} label={tag} />
          ))}
        </div>
      )}

      {/* Footer: Actions */}
      <div className="flex items-center justify-between pt-4 border-t border-gray-100">
        <div className="flex items-center gap-4">
          <VoteButtons
            upvotes={upvotes}
            downvotes={downvotes}
            onVote={handleVote}
            disabled={isVoting}
          />
          <Link
            to={`/post/${post._id}`}
            className="flex items-center gap-1 text-gray-500 hover:text-blue-600 transition-colors"
          >
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
              />
            </svg>
            <span className="text-sm">{commentCount} comments</span>
          </Link>
        </div>

        <Link
          to={`/post/${post._id}`}
          className="text-blue-600 hover:text-blue-800 font-medium text-sm"
        >
          Read more →
        </Link>
      </div>
    </div>
  );
}
