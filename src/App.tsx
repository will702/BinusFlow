import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { SidebarProvider, useSidebar } from "./contexts/SidebarContext";
import Sidebar from "./components/Sidebar/Sidebar";
import Dashboard from "./pages/Dashboard/Dashboard";
import Configuration from "./pages/Configuration/Configuration";
import "./App.css";

const AppContent: React.FC = () => {
  const { isExpanded } = useSidebar();

  return (
    <div className="app">
      <Sidebar />
      <div className={`main-content ${!isExpanded ? "sidebar-minimized" : ""}`}>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/configuration" element={<Configuration />} />
        </Routes>
      </div>
    </div>
  );
};

const App: React.FC = () => {
  return (
    <Router>
      <SidebarProvider>
        <AppContent />
      </SidebarProvider>
    </Router>
  );
};

export default App;
