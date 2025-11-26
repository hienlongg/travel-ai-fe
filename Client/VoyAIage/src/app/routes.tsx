import { Routes, Route } from "react-router-dom";
import ChatbotPage from "../presentation/pages/ChatbotPage";

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<ChatbotPage />} />
    </Routes>
  );
}
