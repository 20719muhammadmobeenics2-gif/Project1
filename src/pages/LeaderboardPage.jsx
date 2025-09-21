import React, { useContext, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import LeaderboardList from "../components/LeaderboardList";
import { AuthContext } from "../context/AuthContext";

export default function LeaderboardPage() {
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  useEffect(() => {
    if (!user) {
      navigate("/login");
      return;
    }
  }, [user, navigate]);
  return (
    <div className="max-w-4xl mx-auto p-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Leaderboard</h1>
        <p className="text-gray-600">
          See who's making the biggest impact in our community
        </p>
      </div>

      <LeaderboardList refreshInterval={30000} />
    </div>
  );
}
