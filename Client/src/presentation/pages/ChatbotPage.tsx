import { useState } from "react";
import MapView from "../components/MapView";
import { ChatWindow } from "../components/ChatWindow";
import Sidebar from "../components/MainComponents/SideBar";
export default function ChatbotPage() {
  const [mapQuery, setMapQuery] = useState("Mang Den Kon Tum");

  return (
    <div className="flex h-screen w-full">

      {/* LEFT SIDEBAR */}
      <Sidebar /> 

      {/* MIDDLE CONTENT */}
      <div className="flex-1 bg-gray-50 p-6 overflow-y-auto flex justify-center items-start">
        <ChatWindow />
      </div>

      {/* RIGHT MAP */}
      <div className="flex-1 max-w-[50%] min-w-[350px] rounded-4xl h-full border border-gray-300 overflow-hidden">
        <MapView query={mapQuery} />
      </div>
    </div>
  );
}

