import React, { useState } from "react";
import { api } from "../utils/api";

export default function PostForm({
  initial = {},
  onSubmit,
  submitLabel = "Create Post",
  onSuccess,
}) {
  const [title, setTitle] = useState(initial.title || "");
  const [content, setContent] = useState(initial.content || "");
  const [tags, setTags] = useState(initial.tags ? initial.tags.join(", ") : "");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError("");

    try {
      const postData = {
        title,
        content,
        tags: tags
          .split(",")
          .map((t) => t.trim())
          .filter((t) => t.length > 0),
      };

      if (onSubmit) {
        await onSubmit(postData);
      } else {
        // Default: create new post via API
        await api.createPost(postData);
      }

      // Reset form
      setTitle("");
      setContent("");
      setTags("");

      if (onSuccess) onSuccess();
    } catch (err) {
      setError(err.message || "Failed to create post");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6 border border-gray-100">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">
        {initial.title ? "Edit Post" : "Create New Post"}
      </h2>

      {error && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Title *
          </label>
          <input
            className="w-full border border-gray-300 px-4 py-3 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Enter a compelling title..."
            required
            disabled={isSubmitting}
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Content *
          </label>
          <textarea
            className="w-full border border-gray-300 px-4 py-3 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all resize-none"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Share your thoughts, ideas, or questions..."
            rows={6}
            required
            disabled={isSubmitting}
          />
          <div className="text-sm text-gray-500 mt-1">
            {content.length} characters
          </div>
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Tags
          </label>
          <input
            className="w-full border border-gray-300 px-4 py-3 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
            value={tags}
            onChange={(e) => setTags(e.target.value)}
            placeholder="react, javascript, tutorial (comma separated)"
            disabled={isSubmitting}
          />
          <div className="text-sm text-gray-500 mt-1">
            Separate tags with commas
          </div>
        </div>

        <div className="flex gap-4">
          <button
            type="submit"
            disabled={isSubmitting || !title.trim() || !content.trim()}
            className="flex-1 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors font-semibold"
          >
            {isSubmitting ? "Creating..." : submitLabel}
          </button>

          <button
            type="button"
            onClick={() => {
              setTitle("");
              setContent("");
              setTags("");
              setError("");
            }}
            disabled={isSubmitting}
            className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 disabled:opacity-50 transition-colors"
          >
            Clear
          </button>
        </div>
      </form>
    </div>
  );
}
