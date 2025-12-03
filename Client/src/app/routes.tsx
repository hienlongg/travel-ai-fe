import { Routes, Route } from "react-router-dom";
import ChatbotPage from "../presentation/pages/ChatbotPage";
import Sidebar from "../presentation/components/MainComponents/SideBar";
import LoginModal from "../presentation/components/LoginPage/LoginModal";
import RegisterModal from "../presentation/components/LoginPage/RegisterModal";
import TravelLog from "../presentation/components/TravelLogPage/TravelLog";
import TravelLogPage from "../presentation/pages/TravelLogPage";
export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<ChatbotPage />} />
      <Route path="/sidebar" element={<Sidebar />} />
      <Route path="/login" element={<LoginModal isOpen={true} onClose={() => {}} onSwitchToRegister={() => {}} />} />
      <Route path="/register" element={<RegisterModal isOpen={true} onClose={() => {}} onSwitchToLogin={() => {}} />} />
      <Route path="/travellogcomponent" element={<TravelLog />} />  
      <Route path="/travellog" element={<TravelLogPage />} />
    </Routes>
  );
}
