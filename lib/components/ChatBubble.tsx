"use client";

interface Message {
  role: "user" | "assistant";
  content: string;
  id: string;
}

interface ChatBubbleProps {
  message: Message;
  onCopy: () => void;
}

export function ChatBubble({ message, onCopy }: ChatBubbleProps) {
  const isUser = message.role === "user";
  return (
    <div className={`flex ${isUser ? "justify-end" : "justify-start"}`}>
      <div
        className={`max-w-[75%] px-4 py-2 rounded-2xl ${
          isUser
            ? "bg-blue-500 text-white rounded-br-sm"
            : "bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-white rounded-bl-sm"
        }`}
      >
        <div className="relative">
          {!isUser && (
            <span className="mr-2 text-lg" role="img" aria-label="bot">
              📚
            </span>
          )}
          <span className="whitespace-pre-wrap">{message.content}</span>
          {isUser && (
            <button
              onClick={onCopy}
              className="ml-2 text-white/60 hover:text-white transition opacity-0 group-hover:opacity-100"
              title="Copy message"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 inline" viewBox="0 0 20 20" fill="currentColor">
                <path d="M8 2a1 1 0 000 2h2a1 1 0 100-2H8z" />
                <path d="M3 5a2 2 0 012-2 3 3 0 003 3h2a3 3 0 003-3 2 2 0 012 2v6h-4.586l1.293-1.293a1 1 0 00-1.414-1.414l-3 3a1 1 0 000 1.414l3 3a1 1 0 001.414-1.414L10.414 13H15v3a2 2 0 01-2 2H5a2 2 0 01-2-2V5z" />
              </svg>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
