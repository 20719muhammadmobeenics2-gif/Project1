import React from "react";

export default function UserAvatar({ src, alt = "User Avatar", size = 10 }) {
  return (
    <img
      src={src || "https://ui-avatars.com/api/?name=User"}
      alt={alt}
      className={`rounded-full object-cover w-${size} h-${size} border-2 border-blue-400`}
      style={{ width: size * 4, height: size * 4 }}
    />
  );
}
