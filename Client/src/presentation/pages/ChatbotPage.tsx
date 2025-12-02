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
      <ChatWindow />

      {/* RIGHT MAP */}
      <div className="w-[40%] min-w-[350px] h-full border-l">
        <MapView query={mapQuery} />
      </div>
    </div>
  );
}

