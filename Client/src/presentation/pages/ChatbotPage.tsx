import { useState } from "react";
import MapView from "../components/ChatbotPage/MapView";
import { ChatWindow } from "../components/ChatbotPage/ChatWindow";
import Sidebar from "../components/ChatbotPage/SideBar";

export default function ChatbotPage() {
  const [mapQuery] = useState("Mang Den Kon Tum");

  return (
    <div className="flex h-screen w-full">

      {/* LEFT SIDEBAR */}
      <Sidebar />

      {/* MIDDLE CONTENT */}
      <ChatWindow />

      {/* RIGHT MAP */}
      <div className="w-[40%] min-w-[350px] h-full border-l">
        <MapView query={mapQuery} />
      </div>
    </div>
  );
}

