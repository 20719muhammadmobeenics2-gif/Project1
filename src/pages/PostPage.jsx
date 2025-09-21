import React, { useState, useEffect, useContext } from "react";
import { useParams, useNavigate } from "react-router-dom";
import VoteButtons from "../components/VoteButtons";
import Tag from "../components/Tag";
import CommentList from "../components/CommentList";
import CommentForm from "../components/CommentForm";
import AIHelpers from "../components/AIHelpers";
import { api } from "../utils/api";
import { AuthContext } from "../context/AuthContext";

export default function PostPage() {
  const { user } = useContext(AuthContext);
  const { id } = useParams();
  const navigate = useNavigate();
  const [post, setPost] = useState(null);
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!user) {
      navigate("/login");
      return;
    }

    const fetchPost = async () => {
      try {
        const posts = await api.getPosts();
        const foundPost = posts.find((p) => p._id === id);
        if (foundPost) {
          setPost(foundPost);
        } else {
          setError("Post not found");
        }
      } catch (err) {
        setError("Failed to load post");
      } finally {
        setLoading(false);
      }
    };

    fetchPost();
  }, [id, user, navigate]);

  const handleAddComment = async (text) => {
    try {
      const newComment = await api.addComment(id, text);
      setComments([...comments, newComment]);
    } catch (err) {
      alert("Failed to add comment");
    }
  };

  const handleVote = async (vote) => {
    try {
      await api.votePost(id, vote);
      // Refresh post data
      const posts = await api.getPosts();
      const updatedPost = posts.find((p) => p._id === id);
      setPost(updatedPost);
    } catch (err) {
      alert("Failed to vote");
    }
  };

  const handleSummarize = () => {
    alert("AI summary: Key takeaways from this post...");
  };
  const handleGenerateDraft = () => {
    alert("AI draft: Here is a suggested post draft...");
  };

  if (loading) return <div>Loading post...</div>;
  if (error) return <div className="text-red-500">{error}</div>;
  if (!post) return <div>Post not found</div>;

  const upvotes = Array.isArray(post.votes) ? post.votes.filter((v) => v.vote === 1).length : 0;
  const downvotes = Array.isArray(post.votes) ? post.votes.filter((v) => v.vote === -1).length : 0;

  return (
    <div className="bg-white rounded shadow p-6 border border-gray-200">
      {/* Back Button */}
      <button
        onClick={() => navigate(-1)}
        className="mb-4 flex items-center gap-2 px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
      >
        <span className="text-xl">&#8592;</span>
        <span>Back</span>
      </button>

      {/* Post Title */}
      <h1 className="text-2xl font-bold text-gray-800">{post.title}</h1>
      <p className="text-sm text-gray-500">
        by {post.userId?.username} •{" "}
        {new Date(post.createdAt).toLocaleDateString()}
      </p>

      {/* Post Content */}
      <p className="mt-4 text-gray-700">{post.content}</p>

      {/* Tags */}
      <div className="mt-3 flex gap-2">
        {post.tags?.map((tag, index) => (
          <Tag key={index} label={tag} />
        ))}
      </div>

      {/* Voting */}
      <div className="mt-4">
        <VoteButtons
          upvotes={upvotes}
          downvotes={downvotes}
          onVote={handleVote}
        />
      </div>

      {/* AI Helpers */}
      <AIHelpers
        onSummarize={handleSummarize}
        onGenerateDraft={handleGenerateDraft}
      />

      {/* Comments Section */}
      <div className="mt-6">
        <h2 className="text-lg font-semibold">Comments</h2>
        <CommentList comments={comments} />
        <CommentForm onSubmit={handleAddComment} />
      </div>
    </div>
  );
}
