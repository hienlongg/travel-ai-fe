import { useState } from "react";
import MapView from "../components/MapView";

export default function ChatbotPage() {
  const [mapQuery, setMapQuery] = useState("Mang Den Kon Tum"); // default
  
  return (
    <div className="flex h-screen overflow-hidden">
      {/* LEFT SIDEBAR */}
      <div className="w-[280px] bg-white border-r p-4 overflow-y-auto">
        <h2 className="text-lg font-semibold mb-4">
            Sidebar
        </h2>
        {/* Sidebar content */}
      </div>

      {/* MIDDLE CONTENT */}
      <div className="flex-1 bg-gray-50 p-6 overflow-y-auto">
        <h1 className="text-2xl font-bold mb-4">
            Chat Content
        </h1>
        {/* Chat content */}
      </div>

      {/* RIGHT MAP */}
       <div className="w-[40%] min-w-[350px] h-full border-l">
          <MapView query={mapQuery} />
        </div>
    </div>
  );
}
