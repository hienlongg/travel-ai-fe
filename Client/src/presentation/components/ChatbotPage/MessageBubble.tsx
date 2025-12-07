import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

interface MessageBubbleProps {
  message: string;
  isUser: boolean;
  timestamp: string;
  imageUrl?: string;
  isStreaming?: boolean;
}

export function MessageBubble({
  message,
  isUser,
  timestamp,
  imageUrl,
  isStreaming = false,
}: MessageBubbleProps) {
  return (
    <div
      className={`flex ${isUser ? "justify-start" : "justify-start"
        } mb-6 gap-3`}
    >
      {/* Avatar */}
      <div
        className={`w-10 h-10 rounded-full flex 
                    items-center justify-center 
                    flex-shrink-0 
                    ${isUser ? "bg-teal-200" : "bg-black"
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
        {imageUrl && (
          <img
            src={imageUrl}
            alt="User attachment"
            className="max-w-xs max-h-48 rounded-lg mb-2 border border-gray-200"
          />
        )}
        <div className={`px-0 py-1 ${isUser ? "" : ""}`}>
          {isUser ? (
            <p className="text-gray-900 break-words">{message}</p>
          ) : (
            <div className="text-gray-900 break-words prose 
                            prose-sm max-w-none prose-p:my-1 
                            prose-ul:my-1 prose-ol:my-1 
                            prose-li:my-0 prose-headings:my-2 
                            prose-pre:bg-gray-100 prose-pre:p-3 
                            prose-pre:rounded-lg prose-code:bg-gray-100 
                            prose-code:px-1 prose-code:py-0.5 
                            prose-code:rounded prose-code:text-sm 
                            prose-a:text-blue-600 prose-a:no-underline 
                            hover:prose-a:underline">
              <ReactMarkdown remarkPlugins={[remarkGfm]}>
                {message}
              </ReactMarkdown>
              {isStreaming && !message && (
                <div className="flex items-center gap-1 text-gray-400">
                  <span className="animate-bounce" style={{ animationDelay: '0ms' }}>.</span>
                  <span className="animate-bounce" style={{ animationDelay: '150ms' }}>.</span>
                  <span className="animate-bounce" style={{ animationDelay: '300ms' }}>.</span>
                </div>
              )}
            </div>
          )}
        </div>
        <span className="text-xs text-gray-400 mt-1">{timestamp}</span>
      </div>
    </div>
  );
}
