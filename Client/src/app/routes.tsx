import { Routes, Route } from "react-router-dom";
import ChatbotPage from "../presentation/pages/ChatbotPage";
import LoginPage from "../presentation/pages/LoginPage";
import RegisterPage from "../presentation/pages/RegisterPage";
export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<ChatbotPage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />
    </Routes>
  );
}
