import { Routes, Route } from "react-router-dom";
import ChatbotPage from "../presentation/pages/ChatbotPage";
import Sidebar from "../presentation/components/MainComponents/SideBar";
import LandingPage from "../presentation/pages/LandingPage";
export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/chat" element={<ChatbotPage />} />
      <Route path="/sidebar" element={<Sidebar />} />
    </Routes>
  );
}
