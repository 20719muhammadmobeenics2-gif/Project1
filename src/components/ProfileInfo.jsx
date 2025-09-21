import React, { useState } from "react";
import UserAvatar from "./UserAvatar";
import { api } from "../utils/api";

export default function ProfileInfo({ user, onUpdate }) {
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    username: user?.username || "",
    bio: user?.bio || "",
    avatar: user?.avatar || "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleEdit = () => {
    setIsEditing(true);
    setFormData({
      username: user?.username || "",
      bio: user?.bio || "",
      avatar: user?.avatar || "",
    });
  };

  const handleCancel = () => {
    setIsEditing(false);
    setError("");
  };

  const handleSave = async () => {
    if (!formData.username.trim()) {
      setError("Username is required");
      return;
    }

    setLoading(true);
    setError("");

    try {
      // Call API to update user profile
      const response = await api.updateProfile({
        username: formData.username,
        bio: formData.bio,
        avatar: formData.avatar,
      });

      if (response.message === "Profile updated successfully") {
        const updatedUser = {
          ...user,
          username: formData.username,
          bio: formData.bio,
          avatar: formData.avatar,
        };

        if (onUpdate) {
          onUpdate(updatedUser);
        }

        setIsEditing(false);
      } else {
        setError(response.message || "Failed to update profile");
      }
    } catch (err) {
      setError(err.message || "Failed to update profile");
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  if (!user) {
    return (
      <div className="bg-white rounded-lg shadow-md p-6 border border-gray-100">
        <div className="text-center py-8">
          <div className="text-4xl mb-4">👤</div>
          <p className="text-gray-500">Please log in to view your profile</p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-md p-6 border border-gray-100">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-gray-900">Profile</h2>
        {!isEditing && (
          <button
            onClick={handleEdit}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
          >
            Edit Profile
          </button>
        )}
      </div>

      {error && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
          {error}
        </div>
      )}

      {isEditing ? (
        <div className="space-y-6">
          <div className="flex items-center gap-6">
            <UserAvatar
              src={formData.avatar}
              alt={formData.username}
              size={16}
            />
            <div className="flex-1">
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Avatar URL
              </label>
              <input
                type="url"
                name="avatar"
                value={formData.avatar}
                onChange={handleInputChange}
                className="w-full border border-gray-300 px-3 py-2 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="https://example.com/avatar.jpg"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Username *
            </label>
            <input
              type="text"
              name="username"
              value={formData.username}
              onChange={handleInputChange}
              className="w-full border border-gray-300 px-3 py-2 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Bio
            </label>
            <textarea
              name="bio"
              value={formData.bio}
              onChange={handleInputChange}
              rows={3}
              className="w-full border border-gray-300 px-3 py-2 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
              placeholder="Tell us about yourself..."
            />
          </div>

          <div className="flex gap-4">
            <button
              onClick={handleSave}
              disabled={loading || !formData.username.trim()}
              className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              {loading ? "Saving..." : "Save Changes"}
            </button>
            <button
              onClick={handleCancel}
              disabled={loading}
              className="bg-gray-300 text-gray-700 px-6 py-2 rounded-lg hover:bg-gray-400 disabled:opacity-50 transition-colors"
            >
              Cancel
            </button>
          </div>
        </div>
      ) : (
        <div className="flex items-center gap-6">
          <UserAvatar src={user.avatar} alt={user.username} size={16} />
          <div className="flex-1">
            <h3 className="text-2xl font-bold text-gray-900 mb-2">
              {user.username}
            </h3>
            <p className="text-gray-600 mb-3">{user.bio || "No bio yet"}</p>
            <div className="flex items-center gap-6 text-sm text-gray-500">
              <div className="flex items-center gap-2">
                <span className="font-semibold text-blue-600">
                  {user.score}
                </span>
                <span>points</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="font-semibold">{user.posts?.length || 0}</span>
                <span>posts</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="font-semibold">
                  {user.comments?.length || 0}
                </span>
                <span>comments</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
