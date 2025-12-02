import { Routes, Route } from "react-router-dom";
import ChatbotPage from "../presentation/pages/ChatbotPage";
import Sidebar from "../presentation/components/MainComponents/SideBar";
import LoginModal from "../presentation/components/LoginPage/LoginModal";
export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<ChatbotPage />} />

    
    </Routes>
  );
}
