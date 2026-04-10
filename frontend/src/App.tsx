import React from "react";
import { Route, Routes } from "react-router-dom";
import HeroPage from "./pages/HeroPage";
import ChatPage from "./pages/ChatPage";
import Map from "./pages/Map";

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-[radial-gradient(circle,#d6f0db_0%,#eff9f1_50%,#ffff_100%)] text-slate-900">
      <Routes>
        <Route path="/" element={<HeroPage />} />
        <Route path="/chat" element={<ChatPage />} />
        <Route path="/map" element={<Map />} />
      </Routes>

    </div>
  );
};

export default App;
