import React from "react";

export default function Comment({ author, text, date }) {
  return (
    <div className="p-3 border rounded bg-gray-50 text-gray-700 mb-2">
      <div className="flex items-center gap-2 mb-1">
        <span className="font-semibold text-sm">{author}</span>
        {date && <span className="text-xs text-gray-400">{date}</span>}
      </div>
      <p>{text}</p>
    </div>
  );
}
