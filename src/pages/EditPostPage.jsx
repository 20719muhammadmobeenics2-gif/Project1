import React, { useState, useEffect, useContext } from "react";
import { useParams, useNavigate } from "react-router-dom";
import PostForm from "../components/PostForm";
import { api } from "../utils/api";
import { AuthContext } from "../context/AuthContext";

export default function EditPostPage() {
  const { user } = useContext(AuthContext);
  const { id } = useParams();
  const navigate = useNavigate();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!user) {
      navigate("/login");
      return;
    }

    const fetchPost = async () => {
      try {
        const posts = await api.getPosts();
        const foundPost = posts.find((p) => p._id === id);

        if (!foundPost) {
          setError("Post not found");
          setLoading(false);
          return;
        }

        // Check permissions
        const isOwner = foundPost.userId?._id === user.id;
        const isAdmin = user.role === "admin";

        if (!isOwner && !isAdmin) {
          setError("You don't have permission to edit this post");
          setLoading(false);
          return;
        }

        setPost(foundPost);
      } catch (err) {
        setError("Failed to load post");
      } finally {
        setLoading(false);
      }
    };

    fetchPost();
  }, [id, user, navigate]);

  const handleSubmit = async (data) => {
    try {
      await api.updatePost(id, data);
      navigate(`/post/${id}`);
    } catch (error) {
      throw error; // Let PostForm handle the error display
    }
  };

  if (loading) {
    return (
      <div className="max-w-2xl mx-auto p-6">
        <div className="animate-pulse">
          <div className="h-8 bg-gray-200 rounded w-1/3 mb-6"></div>
          <div className="space-y-6">
            <div className="h-4 bg-gray-200 rounded"></div>
            <div className="h-32 bg-gray-200 rounded"></div>
            <div className="h-4 bg-gray-200 rounded"></div>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="max-w-2xl mx-auto p-6">
        <div className="text-center py-12">
          <div className="text-red-500 text-xl mb-4">⚠️ {error}</div>
          <button
            onClick={() => navigate("/feed")}
            className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors"
          >
            Back to Feed
          </button>
        </div>
      </div>
    );
  }

  if (!post) {
    return (
      <div className="max-w-2xl mx-auto p-6">
        <div className="text-center py-12">
          <div className="text-gray-500 text-xl mb-4">Post not found</div>
          <button
            onClick={() => navigate("/feed")}
            className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors"
          >
            Back to Feed
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto p-6">
      <PostForm
        initial={{
          title: post.title,
          content: post.content,
          tags: post.tags,
        }}
        onSubmit={handleSubmit}
        submitLabel="Update Post"
      />
    </div>
  );
}
