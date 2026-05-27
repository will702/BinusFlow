import React from "react";
import { useTaskStore } from "../../store/taskStore";
import "./Toolbar.css";

interface ToolbarProps {
  onOpenCreateTask: () => void;
  onOpenDeleteAll: () => void;
}

const Toolbar: React.FC<ToolbarProps> = ({
  onOpenCreateTask,
  onOpenDeleteAll,
}) => {
  const { searchQuery, setSearchQuery } = useTaskStore();

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
  };

  return (
    <div className="toolbar">
      <input
        type="text"
        className="search-bar"
        placeholder="Search..."
        value={searchQuery}
        onChange={handleSearchChange}
      />
      <div className="toolbar-actions">
        <button
          className="toolbar-btn add-btn"
          onClick={onOpenCreateTask}
          title="Add Task"
        >
          <i className="bi bi-plus-lg"></i>
        </button>
        <button
          className="toolbar-btn delete-btn"
          onClick={onOpenDeleteAll}
          title="Delete All Tasks"
        >
          <i className="bi bi-trash"></i>
        </button>
      </div>
    </div>
  );
};

export default Toolbar;
