import { Routes, Route } from "react-router-dom";
import ChatbotPage from "../presentation/pages/ChatbotPage";
import LandingPage from "../presentation/pages/LandingPage";
import LoginPage from "../presentation/pages/LoginPage";
import RegisterPage from "../presentation/pages/RegisterPage";
import TravelLogPage from "../presentation/pages/TravelLogPage";
import CreatePage from "../presentation/pages/CreatePage";
import InspirationPage from "../presentation/pages/InspirationPage";
import SavedPage from "../presentation/pages/SavedPage";
import PostDetailPage from "../presentation/pages/PostDetailPage";
import DashboardPage from "../presentation/pages/DashboardPage";
import AboutUsPage from "../presentation/pages/AboutUsPage";

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage onStartChat={() => window.location.href = '/chat'} />} />
      <Route path="/chat" element={<ChatbotPage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />
      <Route path="/travellog" element={<TravelLogPage />} />
      <Route path="/create" element={<CreatePage />} />
      <Route path="/inspiration" element={<InspirationPage />} />
      <Route path="/saved" element={<SavedPage />} />
      <Route path="/dashboard" element={<DashboardPage />} />
      <Route path="/post/:postId" element={<PostDetailPage />} />
      <Route path="/aboutus" element={<AboutUsPage />} />
    </Routes>
  );
}
