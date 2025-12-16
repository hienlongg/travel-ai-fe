import { useState, useRef, useCallback } from "react";
import MapView from "../components/ChatbotPage/MapView";
import { ChatWindow } from "../components/ChatbotPage/ChatWindow";
import Sidebar from "../components/Common/SideBar";
import { type SuggestedLocation } from "../../types/location";

export default function ChatbotPage() {
  const [suggestedLocations, setSuggestedLocations] = useState<SuggestedLocation[]>([]);
  const [chatWindowWidth, setChatWindowWidth] = useState(60); // percentage
  const dividerRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);

  const handleLocationUpdate = (_: string, locations: SuggestedLocation[] = []) => {
    console.log("📍 Suggested locations:", locations);
    setSuggestedLocations(locations);
  };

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
      {/* SIDEBAR */}
      <div className="shrink-0 h-full relative z-[2000]">
        <Sidebar />
      </div>

      {/* CHAT */}
      <div style={{ width: `${chatWindowWidth}%` }} className="flex flex-col">
        <ChatWindow onLocationUpdate={handleLocationUpdate} />

        {/* Disclaimer */}
        <div className="px-4 py-2 text-center text-xs text-gray-500 bg-gray-50 border-t border-gray-200">
          VoyAIage can make mistakes. Check important info.
        </div>
      </div>

      {/* RESIZER */}
      <div
        ref={dividerRef}
        onMouseDown={handleMouseDown}
        className={`w-1 bg-gray-300 hover:bg-blue-500 cursor-col-resize transition-colors ${isDragging ? "bg-blue-500" : ""
          }`}
      />

      {/* MAP */}
      <div
        style={{ width: `${100 - chatWindowWidth}%` }}
        className="h-full border-l"
      >
        <MapView locations={suggestedLocations} />
      </div>
    </div>
  );
}
