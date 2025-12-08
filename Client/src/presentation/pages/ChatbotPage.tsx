import { useState, useRef, useCallback, useEffect } from "react";
import MapView from "../components/ChatbotPage/MapView";
import { ChatWindow } from "../components/ChatbotPage/ChatWindow";
import Sidebar from "../components/Common/SideBar";
import { type SuggestedLocation } from "../../types/location";

export default function ChatbotPage() {
  const [suggestedLocations, setSuggestedLocations] = useState<
    SuggestedLocation[]
  >([]);
  const [chatWindowWidth, setChatWindowWidth] = useState(60); // percentage
  const dividerRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);

  // Mobile state
  const [mobileView, setMobileView] = useState<"chat" | "map" | "sidebar">(
    "chat"
  );
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
      if (window.innerWidth >= 768) {
        setMobileView("chat"); // Reset active view when moving to desktop
      }
    };

    // Initial check
    checkMobile();

    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  const handleLocationUpdate = (
    _: string,
    locations: SuggestedLocation[] = []
  ) => {
    console.log("📍 Raw backend locations:", locations);
    setSuggestedLocations(locations);
    // On mobile, switch to map when locations are found?
    // Maybe optional, but let's keep it manual for now or auto-switch
    // if (locations.length > 0 && isMobile) {
    //    // setMobileView('map'); // Optional: Auto-switch to map
    // }
  };

  const handleMouseDown = useCallback(() => {
    setIsDragging(true);
  }, []);

  const handleMouseUp = useCallback(() => {
    setIsDragging(false);
  }, []);

  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (!isDragging || !containerRef.current || isMobile) return;

      const container = containerRef.current;
      const rect = container.getBoundingClientRect();
      const newWidth = ((e.clientX - rect.left) / rect.width) * 100;

      if (newWidth >= 30 && newWidth <= 70) {
        setChatWindowWidth(newWidth);
      }
    },
    [isDragging, isMobile]
  );

  return (
    <div
      ref={containerRef}
      className="flex h-screen w-full flex-col md:flex-row overflow-hidden relative"
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseUp}
    >
      {/* SIDEBAR - Desktop */}
      <div className="shrink-0 h-full relative z-[2000] hidden md:block">
        <Sidebar />
      </div>

      {/* MOBILE SIDEBAR OVERLAY */}
      {isMobile && mobileView === "sidebar" && (
        <div
          className="fixed inset-0 z-[4000] bg-black/50 backdrop-blur-sm transition-opacity"
          onClick={() => setMobileView("chat")}
        >
          <div
            className="w-64 h-full bg-white shadow-2xl animate-in slide-in-from-left duration-300"
            onClick={(e) => e.stopPropagation()}
          >
            <Sidebar />
          </div>
        </div>
      )}

      {/* CHAT */}
      <div
        style={{ width: isMobile ? "100%" : `${chatWindowWidth}%` }}
        className={`${
          mobileView === "chat" || mobileView === "sidebar" ? "flex" : "hidden"
        } md:flex flex-col h-full`}
      >
        <ChatWindow onLocationUpdate={handleLocationUpdate} />

        {/* Disclaimer */}
        <div className="px-4 py-2 text-center text-xs text-gray-500 bg-gray-50 border-t border-gray-200">
          VoyAIage can make mistakes. Check important info.
        </div>
      </div>

      {/* RESIZER - Hidden on mobile */}
      <div
        ref={dividerRef}
        onMouseDown={handleMouseDown}
        className={`hidden md:block w-1 bg-gray-300 hover:bg-blue-500 cursor-col-resize transition-colors ${
          isDragging ? "bg-blue-500" : ""
        }`}
      />

      {/* MAP */}
      <div
        style={{ width: isMobile ? "100%" : `${100 - chatWindowWidth}%` }}
        className={`${
          mobileView === "map" ? "block" : "hidden"
        } md:block h-full border-l relative`}
      >
        <MapView locations={suggestedLocations} />
      </div>

      {/* MOBILE TOGGLE CONTROL */}
      <div className="md:hidden absolute bottom-6 left-1/2 -translate-x-1/2 z-[3000] flex bg-white/90 backdrop-blur-md p-1.5 rounded-full shadow-xl border border-gray-200 gap-1">
        <button
          onClick={() => setMobileView("sidebar")}
          className={`px-4 py-2.5 rounded-full text-sm font-semibold transition-all ${
            mobileView === "sidebar"
              ? "bg-slate-900 text-white shadow-md"
              : "text-slate-600 hover:bg-slate-100"
          }`}
        >
          Sidebar
        </button>
        <button
          onClick={() => setMobileView("chat")}
          className={`px-6 py-2.5 rounded-full text-sm font-semibold transition-all ${
            mobileView === "chat"
              ? "bg-slate-900 text-white shadow-md"
              : "text-slate-600 hover:bg-slate-100"
          }`}
        >
          Chat
        </button>
        <button
          onClick={() => setMobileView("map")}
          className={`px-6 py-2.5 rounded-full text-sm font-semibold transition-all ${
            mobileView === "map"
              ? "bg-slate-900 text-white shadow-md"
              : "text-slate-600 hover:bg-slate-100"
          }`}
        >
          Map
        </button>
      </div>
    </div>
  );
}
