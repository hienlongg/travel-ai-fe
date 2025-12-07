import { useState, useEffect, useRef } from "react";
import { MessageBubble } from "../ChatbotPage/MessageBubble";
import { InputBar } from "../ChatbotPage/InputBar";
import { type BackendLocation } from "../../../types/location";

interface Message {
  id: number;
  text: string;
  isUser: boolean;
  timestamp: string;
  isStreaming?: boolean;
  imageUrl?: string; // URL of the uploaded image
}

interface ChatWindowProps {
  onLocationUpdate?: (location: string, locations?: BackendLocation[]) => void;
}

export function ChatWindow({ onLocationUpdate }: ChatWindowProps) {
  // helper được hoisted nên dùng trước cũng OK
  function getCurrentTime() {
    const now = new Date();
    return now.toLocaleTimeString("vi-VN", {
      hour: "2-digit",
      minute: "2-digit",
    });
  }

  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      text: "Xin chào! Tôi là chatbot du lịch VoyAIage. Hãy hỏi tôi về các địa điểm du lịch, lên kế hoạch chuyến đi, hoặc bất kỳ điều gì bạn muốn biết!",
      isUser: false,
      timestamp: getCurrentTime(),
    },
  ]);
  const [isLoading, setIsLoading] = useState(false);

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

  const sendMessageToAPI = async (messageText: string, imageFile?: File): Promise<void> => {
    const botMessageId = Date.now() + 1;

    // Add empty bot message that will be streamed
    setMessages((prev) => [
      ...prev,
      {
        id: botMessageId,
        text: "",
        isUser: false,
        timestamp: getCurrentTime(),
        isStreaming: true,
      },
    ]);

    try {
      // Upload image if provided
      let imageUrl: string | undefined;
      if (imageFile) {
        const formData = new FormData();
        formData.append("file", imageFile);

        const uploadResponse = await fetch("/api/upload/image", {
          method: "POST",
          credentials: "include",
          body: formData,
        });

        if (!uploadResponse.ok) {
          throw new Error("Image upload failed");
        }

        const uploadData = await uploadResponse.json();
        // Use the filename returned to construct the image URL
        imageUrl = `/api/upload/image/${uploadData.filename}`;
      }

      const payload: any = { message: messageText };
      if (imageUrl) {
        payload.imageUrl = imageUrl;
      }

      const response = await fetch("/api/chat/message/stream", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify(payload),
      });

      // Nếu stream lỗi → fallback non-stream
      if (!response.ok) {
        // If streaming fails, try non-streaming endpoint
        const fallbackPayload: any = { message: messageText };
        if (imageUrl) {
          fallbackPayload.imageUrl = imageUrl;
        }

        const fallbackResponse = await fetch("/api/chat/message", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          credentials: "include",
          body: JSON.stringify(fallbackPayload),
        });

        if (!fallbackResponse.ok) {
          const errorData = await fallbackResponse.json();
          throw new Error(errorData.error || "Failed to get response");
        }

        const data = await fallbackResponse.json();

        setMessages((prev) =>
          prev.map((msg) =>
            msg.id === botMessageId
              ? { ...msg, text: data.response, isStreaming: false }
              : msg
          )
        );

        // ✅ đọc locations từ root
        if (
          data.locations &&
          Array.isArray(data.locations) &&
          onLocationUpdate
        ) {
          console.log("Non-stream locations:", data.locations);
          onLocationUpdate("", data.locations);
        }
        return;
      }

      // Handle SSE streaming
      const reader = response.body?.getReader();
      const decoder = new TextDecoder();

      if (!reader) {
        throw new Error("No response body");
      }

      let accumulatedText = "";

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        const chunk = decoder.decode(value, { stream: true });
        const lines = chunk.split("\n");

        for (const line of lines) {
          if (!line.startsWith("data: ")) continue;

          try {
            const data = JSON.parse(line.slice(6));

            if (data.token) {
              accumulatedText += data.token;
              setMessages((prev) =>
                prev.map((msg) =>
                  msg.id === botMessageId
                    ? { ...msg, text: accumulatedText }
                    : msg
                )
              );
            }

            if (data.done) {
              setMessages((prev) =>
                prev.map((msg) =>
                  msg.id === botMessageId
                    ? { ...msg, isStreaming: false }
                    : msg
                )
              );

              // ✅ đọc locations từ event cuối
              if (
                data.locations &&
                Array.isArray(data.locations) &&
                onLocationUpdate
              ) {
                console.log("Stream locations:", data.locations);
                onLocationUpdate("", data.locations);
              }
            }

            if (data.error) {
              throw new Error(data.error);
            }
          } catch (parseError) {
            console.warn("Failed to parse SSE data:", line);
          }
        }
      }

      // Mark streaming as complete (phòng trường hợp done không bắn)
      setMessages((prev) =>
        prev.map((msg) =>
          msg.id === botMessageId ? { ...msg, isStreaming: false } : msg
        )
      );
    } catch (error) {
      console.error("Chat error:", error);
      const errorMessage =
        error instanceof Error ? error.message : "Đã xảy ra lỗi khi xử lý tin nhắn";

      setMessages((prev) =>
        prev.map((msg) =>
          msg.id === botMessageId
            ? {
                ...msg,
                text: `❌ ${errorMessage}. Vui lòng thử lại sau.`,
                isStreaming: false,
              }
            : msg
        )
      );
    }
  };

  const handleSendMessage = async (messageText: string, imageFile?: File) => {
    if (isLoading) return;

    // Create preview URL for immediate display
    let imageUrl: string | undefined;
    if (imageFile) {
      imageUrl = URL.createObjectURL(imageFile);
    }

    // Add user message
    const userMessage: Message = {
      id: Date.now(),
      text: messageText,
      isUser: true,
      timestamp: getCurrentTime(),
      imageUrl: imageUrl,
    };

    setMessages((prev) => [...prev, userMessage]);
    setIsLoading(true);

    try {
      await sendMessageToAPI(messageText, imageFile);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="w-full h-[calc(100vh-4rem)] bg-white rounded-2xl shadow-sm border border-gray-200 flex flex-col overflow-hidden">
      {/* Header */}
      <div className="bg-white px-6 py-4 flex items-center justify-between border-b border-gray-200">
        <div className="flex items-center gap-2">
          <h1 className="text-gray-900">Trip Planning Assistance</h1>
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
              imageUrl={message.imageUrl}
              isStreaming={message.isStreaming}
            />
          ))}
          <div ref={messagesEndRef} />
        </div>
      </div>

      {/* Input Bar */}
      <InputBar onSendMessage={handleSendMessage} disabled={isLoading} />
    </div>
  );
}
