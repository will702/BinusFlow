import React from "react";
import { Task } from "../../types";
import { getContrastColor } from "../../utils";
import "./TaskCard.css";

interface TaskCardProps {
  task: Task;
  onView: (task: Task) => void;
  onDelete: (task: Task) => void;
  onSelect: (task: Task) => void;
  isSelected: boolean;
}

const TaskCard: React.FC<TaskCardProps> = ({
  task,
  onView,
  onDelete,
  onSelect,
  isSelected,
}) => {
  const handleCardClick = (e: React.MouseEvent) => {
    // If clicking the delete button, don't handle card click
    if ((e.target as HTMLElement).closest(".task-delete-btn")) {
      return;
    }

    // If already selected, second click opens view modal
    if (isSelected) {
      onView(task);
    } else {
      // First click: select the task
      onSelect(task);
    }
  };

  const handleDeleteClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    onDelete(task);
  };

  const textColor = getContrastColor(task.color);

  return (
    <div
      className={`task-card ${isSelected ? "enlarged" : ""}`}
      style={{ backgroundColor: task.color }}
      onClick={handleCardClick}
      onMouseDown={(e) => {
        // Allow drag to work by not preventing default on mousedown
        // Only prevent if clicking on delete button
        if ((e.target as HTMLElement).closest(".task-delete-btn")) {
          e.stopPropagation();
        }
      }}
    >
      <div className="task-content" style={{ color: textColor }}>
        <div className="task-title">{task.title}</div>
        {isSelected && (
          <div className="task-description-preview">{task.description}</div>
        )}
      </div>
      {isSelected && (
        <button
          className="task-delete-btn"
          onClick={handleDeleteClick}
          title="Delete Task"
          aria-label="Delete Task"
        >
          <i className="bi bi-x-lg"></i>
        </button>
      )}
    </div>
  );
};

export default TaskCard;
