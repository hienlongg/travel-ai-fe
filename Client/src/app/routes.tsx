import { Routes, Route } from "react-router-dom";
import ChatbotPage from "../presentation/pages/ChatbotPage";
import Sidebar from "../presentation/components/MainComponents/SideBar";
export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<ChatbotPage />} />
      <Route path="/sidebar" element={<Sidebar />} />
    
    </Routes>
  );
}
