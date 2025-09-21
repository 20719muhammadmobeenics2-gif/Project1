import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

export default function HomePage() {
  const { user } = useContext(AuthContext);

  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] text-center">
      <h1 className="text-4xl font-bold mb-4 text-blue-700">
        Welcome to the Community AI Forum
      </h1>
      <p className="text-lg text-gray-700 mb-6 max-w-xl">
        Connect, share, and learn with fellow developers! Post questions, share
        knowledge, vote on content, and climb the leaderboard. Try our AI
        helpers for summarizing discussions and generating post drafts.
      </p>

      {user ? (
        <div className="space-y-4">
          <p className="text-lg text-green-600 font-semibold">
            Welcome back, {user.username}! 👋
          </p>
          <div className="flex gap-4">
            <Link
              to="/feed"
              className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors"
            >
              View Feed
            </Link>
            <Link
              to="/create"
              className="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 transition-colors"
            >
              Create Post
            </Link>
            <Link
              to="/profile"
              className="bg-gray-600 text-white px-6 py-3 rounded-lg hover:bg-gray-700 transition-colors"
            >
              My Profile
            </Link>
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          <p className="text-lg text-gray-600">
            Please log in to access the community features
          </p>
          <div className="flex gap-4">
            <Link
              to="/register"
              className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors"
            >
              Get Started
            </Link>
            <Link
              to="/login"
              className="bg-gray-200 text-blue-700 px-6 py-3 rounded-lg hover:bg-gray-300 transition-colors"
            >
              Login
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
