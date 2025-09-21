import React from "react";

export default function Tag({ label }) {
  return (
    <span className="px-2 py-1 text-xs bg-blue-100 text-blue-700 rounded mr-1">
      #{label}
    </span>
  );
}
