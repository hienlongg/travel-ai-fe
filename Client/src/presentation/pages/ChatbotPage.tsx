import { useState, useRef, useCallback } from "react";
import MapView from "../components/ChatbotPage/MapView";
import { ChatWindow } from "../components/ChatbotPage/ChatWindow";
import Sidebar from "../components/ChatbotPage/SideBar";

export default function ChatbotPage() {
  const [mapQuery] = useState("Mang Den Kon Tum");
  const [chatWindowWidth, setChatWindowWidth] = useState(60); // percentage
  const dividerRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);

  const handleMouseDown = useCallback(() => {
    setIsDragging(true);
  }, []);

  const handleMouseUp = useCallback(() => {
    setIsDragging(false);
  }, []);

  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (!isDragging || !containerRef.current) return;

      const container = containerRef.current;
      const rect = container.getBoundingClientRect();
      const newWidth = ((e.clientX - rect.left) / rect.width) * 100;

      // Constrain between 30% and 70%
      if (newWidth >= 30 && newWidth <= 70) {
        setChatWindowWidth(newWidth);
      }
    },
    [isDragging]
  );

  return (
    <div
      ref={containerRef}
      className="flex h-screen w-full"
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseUp}
    >
      {/* LEFT SIDEBAR */}
      <Sidebar />

      {/* MIDDLE CONTENT */}
      <div style={{ width: `${chatWindowWidth}%` }} className="flex flex-col">
        <ChatWindow />
      </div>

      {/* RESIZER */}
      <div
        ref={dividerRef}
        onMouseDown={handleMouseDown}
        className={`w-1 bg-gray-300 hover:bg-blue-500 cursor-col-resize transition-colors ${
          isDragging ? "bg-blue-500" : ""
        }`}
      />

      {/* RIGHT MAP */}
      <div
        style={{ width: `${100 - chatWindowWidth}%` }}
        className="h-full border-l"
      >
        <MapView query={mapQuery} />
      </div>
    </div>
  );
}

