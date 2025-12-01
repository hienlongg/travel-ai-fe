import { useState } from "react";
import MapView from "../components/MapView";
import { ChatWindow } from "../components/ChatWindow";

export default function ChatbotPage() {
  const [mapQuery, setMapQuery] = useState("Mang Den Kon Tum"); // default

  return (
    <div className="flex h-screen overflow-hidden">
      {/* LEFT SIDEBAR */}
      <div className="w-[280px] bg-white border-r p-4 overflow-y-auto">
        <h2 className="text-lg font-semibold mb-4">Sidebar</h2>
        {/* Sidebar content */}
      </div>

      {/* MIDDLE CONTENT */}
      <ChatWindow />

      {/* RIGHT MAP */}
      <div className="w-[40%] min-w-[350px] h-full border-l">
        <MapView query={mapQuery} />
      </div>
    </div>
  );
}

// {/* MIDDLE CONTENT */}
// <div className="flex-1 bg-gray-50 p-6 overflow-y-auto flex items-start">
//   {/* Nếu muốn ChatWindow chiếm chiều cao toàn trang và căn giữa: */}
//   <div className="w-full max-w-3xl mx-auto">
//     <ChatWindow />
//   </div>
// </div>
