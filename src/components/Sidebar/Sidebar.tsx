import React from "react";
import { NavLink } from "react-router-dom";
import { useSidebar } from "../../contexts/SidebarContext";
import "./Sidebar.css";

const Sidebar: React.FC = () => {
  const { isExpanded, setIsExpanded } = useSidebar();

  const toggleSidebar = () => {
    setIsExpanded(!isExpanded);
  };

  return (
    <div className={`sidebar ${isExpanded ? "expanded" : "minimized"}`}>
      <div className="sidebar-header">
        {isExpanded && (
          <div className="sidebar-logo">
            <i className="bi bi-building logo-icon"></i>
            <span className="logo-text">BinusFlow</span>
          </div>
        )}
        <button
          className="sidebar-toggle"
          onClick={toggleSidebar}
          title={isExpanded ? "Collapse sidebar" : "Expand sidebar"}
        >
          <i
            className={`bi ${
              isExpanded ? "bi-chevron-left" : "bi-chevron-right"
            }`}
          ></i>
        </button>
      </div>

      <nav className="sidebar-nav">
        <NavLink
          to="/"
          className={({ isActive }) => `nav-item ${isActive ? "active" : ""}`}
          title="Dashboard"
        >
          <i className="bi bi-house-door nav-icon"></i>
          {isExpanded && <span className="nav-text">Dashboard</span>}
        </NavLink>

        <NavLink
          to="/configuration"
          className={({ isActive }) => `nav-item ${isActive ? "active" : ""}`}
          title="Configuration"
        >
          <i className="bi bi-gear nav-icon"></i>
          {isExpanded && <span className="nav-text">Configuration</span>}
        </NavLink>
      </nav>
    </div>
  );
};

export default Sidebar;
