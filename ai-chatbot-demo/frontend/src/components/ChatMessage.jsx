import React from "react";

/**
 * Teaching: Simple chat bubble component.
 * User messages on the right (blue), assistant on the left (gray/dark).
 */
export default function ChatMessage({ role, content }) {
  const isUser = role === "user";
  return (
    <div className={`flex ${isUser ? "justify-end" : "justify-start"} mb-3`}>
      <div
        className={`max-w-[80%] rounded-2xl px-4 py-2 text-sm leading-relaxed ${
          isUser
            ? "bg-blue-600 text-white rounded-br-sm"
            : "bg-gray-100 dark:bg-gray-700 dark:text-gray-100 text-gray-900 rounded-bl-sm"
        }`}
      >
        <div className="font-semibold mb-1">{isUser ? "You" : "Assistant"}</div>
        <div className="whitespace-pre-wrap">{content}</div>
      </div>
    </div>
  );
}
