import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import UserAvatar from "./UserAvatar";

export default function Navbar() {
  const { user, logout } = useContext(AuthContext);

  return (
    <nav className="flex items-center justify-between px-6 py-4 bg-blue-600 text-white shadow-lg">
      <div className="font-bold text-xl">
        <Link to="/" className="hover:text-blue-200 transition-colors">
          Community AI Forum
        </Link>
      </div>

      <div className="flex items-center space-x-6">
        <Link to="/" className="hover:text-blue-200 transition-colors">
          Home
        </Link>
        <Link to="/feed" className="hover:text-blue-200 transition-colors">
          Feed
        </Link>
        <Link
          to="/leaderboard"
          className="hover:text-blue-200 transition-colors"
        >
          Leaderboard
        </Link>

        {user ? (
          <div className="flex items-center space-x-4">
            <Link
              to="/create"
              className="bg-blue-500 hover:bg-blue-700 px-3 py-1 rounded-lg transition-colors"
            >
              Create Post
            </Link>

            <div className="flex items-center space-x-2">
              <UserAvatar
                src={user.avatar}
                alt={user.username}
                size={8}
                className="border-2 border-white"
              />
              <Link
                to="/profile"
                className="hover:text-blue-200 transition-colors font-medium"
              >
                {user.username}
              </Link>
            </div>

            <button
              onClick={logout}
              className="bg-red-500 hover:bg-red-700 px-3 py-1 rounded-lg transition-colors"
            >
              Logout
            </button>
          </div>
        ) : (
          <div className="flex items-center space-x-4">
            <Link to="/login" className="hover:text-blue-200 transition-colors">
              Login
            </Link>
            <Link
              to="/register"
              className="bg-blue-500 hover:bg-blue-700 px-3 py-1 rounded-lg transition-colors"
            >
              Register
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
}
