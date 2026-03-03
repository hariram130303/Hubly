import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./pages/admin/Login";
import Signup from "./pages/admin/SignUp";
import Dashboard from "./pages/admin/Dashboard";
import ContactCenter from "./pages/admin/ContactCenter";
import Analytics from "./pages/admin/Analytics";
import ChatBot from "./pages/admin/ChatBot";
import TeamPage from "./pages/admin/Team/TeamPage";
import Settings from "./pages/admin/Settings";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Auth */}
        <Route path="/" element={<Login />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        {/* Dashboard */}
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/contactcenter" element={<ContactCenter />} />
        <Route path="/analytics" element={<Analytics />} />
        <Route path="/chatbot" element={<ChatBot />} />
        <Route path="/teampage" element={<TeamPage />} />
        <Route path="/settings" element={<Settings />} />

      </Routes>
    </BrowserRouter>
  );
}
