import React, { useContext, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import PostForm from "../components/PostForm";
import { api } from "../utils/api";
import { AuthContext } from "../context/AuthContext";

export default function CreateEditPostPage() {
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  useEffect(() => {
    if (!user) {
      navigate("/login");
      return;
    }
  }, [user, navigate]);

  const handleSubmit = async (data) => {
    try {
      await api.createPost(data);
      navigate("/feed");
    } catch (error) {
      throw error; // Let PostForm handle the error display
    }
  };

  const handleSuccess = () => {
    navigate("/feed");
  };

  return (
    <div className="max-w-2xl mx-auto p-6">
      <PostForm 
        onSubmit={handleSubmit}
        onSuccess={handleSuccess}
        submitLabel="Create Post"
      />
    </div>
  );
}
