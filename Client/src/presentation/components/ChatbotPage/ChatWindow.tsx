import { useState, useEffect, useRef } from "react";
import { MessageBubble } from "../ChatbotPage/MessageBubble.tsx";
import { InputBar } from "../ChatbotPage/InputBar.tsx";

interface Message {
  id: number;
  text: string;
  isUser: boolean;
  timestamp: string;
}

export function ChatWindow() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      text: "Xin chào! Tôi là chatbot hỗ trợ. Bạn có thể hỏi tôi bất kỳ điều gì.",
      isUser: false,
      timestamp: getCurrentTime(),
    },
  ]);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Auto scroll to bottom when new message is added
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  function getCurrentTime() {
    const now = new Date();
    return now.toLocaleTimeString("vi-VN", {
      hour: "2-digit",
      minute: "2-digit",
    });
  }

  function getBotResponse(userMessage: string): string {
    const lowerMessage = userMessage.toLowerCase().trim();

    const responses: Record<string, string> = {
      "xin chào": "Chào bạn, tôi là chatbot hỗ trợ!",
      chào: "Chào bạn, tôi là chatbot hỗ trợ!",
      hello: "Chào bạn, tôi là chatbot hỗ trợ!",
      hi: "Chào bạn, tôi là chatbot hỗ trợ!",
      "giờ hiện tại là gì":
        "Chatbot chưa kết nối đồng hồ, nhưng bạn có thể xem trên thiết bị.",
      "giờ hiện tại":
        "Chatbot chưa kết nối đồng hồ, nhưng bạn có thể xem trên thiết bị.",
      "mấy giờ":
        "Chatbot chưa kết nối đồng hồ, nhưng bạn có thể xem trên thiết bị.",
      "ai tạo ra bạn": "Tôi được xây dựng bởi nhóm phát triển dự án.",
      "ai làm ra bạn": "Tôi được xây dựng bởi nhóm phát triển dự án.",
    };

    return (
      responses[lowerMessage] ||
      "Xin lỗi, tôi chưa có câu trả lời cho câu hỏi này."
    );
  }

  const handleSendMessage = (messageText: string) => {
    // Add user message
    const userMessage: Message = {
      id: Date.now(),
      text: messageText,
      isUser: true,
      timestamp: getCurrentTime(),
    };

    setMessages((prev) => [...prev, userMessage]);

    // Simulate bot typing delay and add bot response
    setTimeout(() => {
      const botMessage: Message = {
        id: Date.now() + 1,
        text: getBotResponse(messageText),
        isUser: false,
        timestamp: getCurrentTime(),
      };

      setMessages((prev) => [...prev, botMessage]);
    }, 800);
  };

  return (
    <div className="w-full max-w-3xl h-[calc(100vh-4rem)] bg-white rounded-2xl shadow-sm border border-gray-200 flex flex-col overflow-hidden">
      {/* Header */}
      <div className="bg-white px-6 py-4 flex items-center justify-between border-b border-gray-200">
        <div className="flex items-center gap-2">
          <h1 className="text-gray-900">Trip Planning Assistance</h1>
          <svg
            className="w-4 h-4 text-gray-500"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 9l-7 7-7-7"
            />
          </svg>
        </div>
        <div className="flex gap-4">
          <button className="text-gray-500 hover:text-gray-900 transition-colors">
            Where
          </button>
          <button className="text-gray-500 hover:text-gray-900 transition-colors">
            When
          </button>
        </div>
      </div>

      {/* Message List */}
      <div className="flex-1 overflow-y-auto px-6 py-6 bg-white scroll-smooth">
        <div className="space-y-2">
          {messages.map((message) => (
            <MessageBubble
              key={message.id}
              message={message.text}
              isUser={message.isUser}
              timestamp={message.timestamp}
            />
          ))}
          <div ref={messagesEndRef} />
        </div>
      </div>

      {/* Input Bar */}
      <InputBar onSendMessage={handleSendMessage} />
    </div>
  );
}
