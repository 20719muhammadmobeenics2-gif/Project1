import React from "react";

export default function AIHelpers({ onSummarize, onGenerateDraft }) {
  return (
    <div className="flex gap-4 my-4">
      <button
        onClick={onSummarize}
        className="bg-purple-600 text-white px-4 py-2 rounded hover:bg-purple-700"
      >
        Summarize with AI
      </button>
      <button
        onClick={onGenerateDraft}
        className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
      >
        Generate Draft with AI
      </button>
    </div>
  );
}
