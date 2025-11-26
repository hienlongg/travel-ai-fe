interface MessageBubbleProps {
  message: string;
  isUser: boolean;
  timestamp: string;
}

export function MessageBubble({
  message,
  isUser,
  timestamp,
}: MessageBubbleProps) {
  return (
    <div
      className={`flex ${
        isUser ? "justify-start" : "justify-start"
      } mb-6 gap-3`}
    >
      {/* Avatar */}
      <div
        className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${
          isUser ? "bg-teal-200" : "bg-black"
        }`}
      >
        {isUser ? (
          <span className="text-lg">👤</span>
        ) : (
          <span className="text-lg">✨</span>
        )}
      </div>

      {/* Message Content */}
      <div className="flex flex-col max-w-[calc(100%-4rem)]">
        <div className={`px-0 py-1 ${isUser ? "" : ""}`}>
          <p className="text-gray-900 break-words">{message}</p>
        </div>
        <span className="text-xs text-gray-400 mt-1">{timestamp}</span>
      </div>
    </div>
  );
}
