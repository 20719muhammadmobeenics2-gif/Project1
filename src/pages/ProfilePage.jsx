import React, { useState, useEffect, useContext } from "react";
import { useNavigate } from "react-router-dom";
import ProfileInfo from "../components/ProfileInfo";
import PostCard from "../components/PostCard";
import CommentList from "../components/CommentList";
import { AuthContext } from "../context/AuthContext";
import { api } from "../utils/api";

export default function ProfilePage() {
  const { user, setUser } = useContext(AuthContext);
  const navigate = useNavigate();
  const [userPosts, setUserPosts] = useState([]);
  const [userComments, setUserComments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!user) {
      navigate("/login");
      return;
    }
    fetchUserData();
  }, [user, navigate]);

  const fetchUserData = async () => {
    try {
      setLoading(true);

      // Fetch user's posts
      const posts = await api.getPosts();
      const userPostsData = posts.filter(
        (post) => post.userId?._id === user.id
      );
      setUserPosts(userPostsData);

      // For now, we'll use mock comments since we don't have a comments API endpoint yet
      setUserComments([
        {
          id: 1,
          author: user.username,
          text: "Thanks for the tips!",
          date: "2025-09-21",
        },
        {
          id: 2,
          author: user.username,
          text: "Great post!",
          date: "2025-09-20",
        },
      ]);
    } catch (err) {
      setError("Failed to load profile data");
      console.error("Profile fetch error:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleProfileUpdate = (updatedUser) => {
    setUser(updatedUser);
  };

  const handleVote = (postId, vote) => {
    // Update local state optimistically
    setUserPosts((prevPosts) =>
      prevPosts.map((post) => {
        if (post._id === postId) {
          const currentVotes = Array.isArray(post.votes) ? post.votes : [];
          const filteredVotes = currentVotes.filter(
            (v) => v.userId !== user.id
          );
          filteredVotes.push({ userId: user.id, vote });
          return { ...post, votes: filteredVotes };
        }
        return post;
      })
    );
  };

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto p-6">
        <div className="animate-pulse">
          <div className="bg-white rounded-lg shadow-md p-6 mb-8">
            <div className="flex items-center gap-6">
              <div className="w-16 h-16 bg-gray-200 rounded-full"></div>
              <div className="flex-1 space-y-3">
                <div className="h-6 bg-gray-200 rounded w-1/3"></div>
                <div className="h-4 bg-gray-200 rounded w-2/3"></div>
                <div className="h-4 bg-gray-200 rounded w-1/4"></div>
              </div>
            </div>
          </div>
          <div className="space-y-4">
            {[...Array(2)].map((_, i) => (
              <div key={i} className="bg-white rounded-lg shadow-md p-6">
                <div className="space-y-3">
                  <div className="h-6 bg-gray-200 rounded w-3/4"></div>
                  <div className="h-4 bg-gray-200 rounded"></div>
                  <div className="h-4 bg-gray-200 rounded w-5/6"></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="max-w-4xl mx-auto p-6">
        <div className="text-center py-12">
          <div className="text-red-500 text-xl mb-4">⚠️ {error}</div>
          <button
            onClick={fetchUserData}
            className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto p-6">
      <ProfileInfo user={user} onUpdate={handleProfileUpdate} />

      <div className="mt-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-gray-900">My Posts</h2>
          <span className="text-sm text-gray-500">
            {userPosts.length} posts
          </span>
        </div>

        {userPosts.length === 0 ? (
          <div className="bg-white rounded-lg shadow-md p-8 text-center">
            <div className="text-4xl mb-4">📝</div>
            <h3 className="text-lg font-semibold text-gray-700 mb-2">
              No posts yet
            </h3>
            <p className="text-gray-500 mb-4">
              Start sharing your thoughts with the community!
            </p>
            <a
              href="/create"
              className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors inline-block"
            >
              Create Your First Post
            </a>
          </div>
        ) : (
          <div className="space-y-6">
            {userPosts.map((post) => (
              <PostCard key={post._id} post={post} onVote={handleVote} />
            ))}
          </div>
        )}
      </div>

      <div className="mt-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-gray-900">My Comments</h2>
          <span className="text-sm text-gray-500">
            {userComments.length} comments
          </span>
        </div>

        {userComments.length === 0 ? (
          <div className="bg-white rounded-lg shadow-md p-8 text-center">
            <div className="text-4xl mb-4">💬</div>
            <h3 className="text-lg font-semibold text-gray-700 mb-2">
              No comments yet
            </h3>
            <p className="text-gray-500">
              Engage with the community by commenting on posts!
            </p>
          </div>
        ) : (
          <div className="bg-white rounded-lg shadow-md p-6">
            <CommentList comments={userComments} />
          </div>
        )}
      </div>
    </div>
  );
}
