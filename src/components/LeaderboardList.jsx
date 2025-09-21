import React, { useState, useEffect } from "react";
import UserAvatar from "./UserAvatar";
import { api } from "../utils/api";

export default function LeaderboardList({ users: propUsers, refreshInterval = 30000 }) {
  const [users, setUsers] = useState(propUsers || []);
  const [loading, setLoading] = useState(!propUsers);
  const [error, setError] = useState("");

  const fetchLeaderboard = async () => {
    try {
      setLoading(true);
      const leaderboardData = await api.getLeaderboard();
      setUsers(leaderboardData);
      setError("");
    } catch (err) {
      setError("Failed to load leaderboard");
      console.error("Leaderboard fetch error:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!propUsers) {
      fetchLeaderboard();
    }
  }, [propUsers]);

  useEffect(() => {
    if (refreshInterval > 0) {
      const interval = setInterval(fetchLeaderboard, refreshInterval);
      return () => clearInterval(interval);
    }
  }, [refreshInterval]);

  if (loading) {
    return (
      <div className="bg-white rounded-lg shadow-md p-6 border border-gray-100">
        <h2 className="text-2xl font-bold mb-6 text-gray-900">Leaderboard</h2>
        <div className="space-y-4">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="flex items-center gap-4 p-3 animate-pulse">
              <div className="w-6 h-6 bg-gray-200 rounded"></div>
              <div className="w-10 h-10 bg-gray-200 rounded-full"></div>
              <div className="flex-1 h-4 bg-gray-200 rounded"></div>
              <div className="w-12 h-4 bg-gray-200 rounded"></div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-white rounded-lg shadow-md p-6 border border-gray-100">
        <h2 className="text-2xl font-bold mb-6 text-gray-900">Leaderboard</h2>
        <div className="text-center py-8">
          <div className="text-red-500 mb-4">{error}</div>
          <button 
            onClick={fetchLeaderboard}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  if (!users || users.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow-md p-6 border border-gray-100">
        <h2 className="text-2xl font-bold mb-6 text-gray-900">Leaderboard</h2>
        <div className="text-center py-8 text-gray-500">
          <div className="text-4xl mb-4">🏆</div>
          <p>No users yet. Be the first to join!</p>
        </div>
      </div>
    );
  }

  const getRankIcon = (rank) => {
    switch (rank) {
      case 1: return "🥇";
      case 2: return "🥈";
      case 3: return "🥉";
      default: return `${rank}.`;
    }
  };

  const getRankColor = (rank) => {
    switch (rank) {
      case 1: return "text-yellow-600";
      case 2: return "text-gray-500";
      case 3: return "text-orange-600";
      default: return "text-gray-700";
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6 border border-gray-100">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-gray-900">Leaderboard</h2>
        <button 
          onClick={fetchLeaderboard}
          className="text-sm text-blue-600 hover:text-blue-800 transition-colors"
        >
          Refresh
        </button>
      </div>
      
      <div className="space-y-3">
        {users.map((user, idx) => {
          const rank = idx + 1;
          const isTopThree = rank <= 3;
          
          return (
            <div
              key={user._id}
              className={`flex items-center gap-4 p-4 rounded-lg transition-all hover:shadow-md ${
                isTopThree 
                  ? 'bg-gradient-to-r from-yellow-50 to-orange-50 border border-yellow-200' 
                  : 'bg-gray-50 hover:bg-gray-100'
              }`}
            >
              <div className={`text-2xl font-bold ${getRankColor(rank)}`}>
                {getRankIcon(rank)}
              </div>
              
              <UserAvatar 
                src={user.avatar} 
                alt={user.username} 
                size={12}
                className={isTopThree ? 'ring-2 ring-yellow-300' : ''}
              />
              
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <span className="font-semibold text-gray-900">{user.username}</span>
                  {isTopThree && (
                    <span className="text-xs bg-yellow-200 text-yellow-800 px-2 py-1 rounded-full">
                      Top {rank}
                    </span>
                  )}
                </div>
                {user.bio && (
                  <p className="text-sm text-gray-600 mt-1">{user.bio}</p>
                )}
              </div>
              
              <div className="text-right">
                <div className={`text-2xl font-bold ${getRankColor(rank)}`}>
                  {user.score}
                </div>
                <div className="text-xs text-gray-500">points</div>
              </div>
            </div>
          );
        })}
      </div>
      
      <div className="mt-6 text-center text-sm text-gray-500">
        Rankings update every 30 seconds
      </div>
    </div>
  );
}
