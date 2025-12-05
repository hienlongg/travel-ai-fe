import { Routes, Route } from "react-router-dom";
import ChatbotPage from "../presentation/pages/ChatbotPage";
import LandingPage from "../presentation/pages/LandingPage";
import LoginPage from "../presentation/pages/LoginPage";
import RegisterPage from "../presentation/pages/RegisterPage";
import TravelLogPage from "../presentation/pages/TravelLogPage";
export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage onStartChat={() => window.location.href = '/chat'} />} />
      <Route path="/chat" element={<ChatbotPage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />
      <Route path="/travellog" element={<TravelLogPage />} />
    </Routes>
  );
}
