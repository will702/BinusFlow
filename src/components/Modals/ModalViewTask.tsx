import React from "react";
import { Task } from "../../types";
import BaseModal from "./BaseModal";

interface ModalViewTaskProps {
  task: Task | null;
  isOpen: boolean;
  onClose: () => void;
  fullscreen?: boolean;
}

const ModalViewTask: React.FC<ModalViewTaskProps> = ({
  task,
  isOpen,
  onClose,
  fullscreen = false,
}) => {
  if (!isOpen || !task) {
    return null;
  }

  return (
    <BaseModal
      isOpen={isOpen}
      onClose={onClose}
      fullscreen={fullscreen}
      ariaLabelledBy="view-task-title"
    >
      <button
        className="modal-close-x"
        onClick={onClose}
        aria-label="Close modal"
        type="button"
      >
        <i className="bi bi-x-lg"></i>
      </button>
      <h2 className="modal-title" id="view-task-title">
        View Task
      </h2>

      <div className="modal-field">
        <label className="modal-label">Title</label>
        <input
          type="text"
          className="modal-input"
          value={task.title}
          readOnly
        />
      </div>

      <div className="modal-field-row">
        <div className="modal-field">
          <label className="modal-label">Status</label>
          <select
            className="modal-select"
            value={task.status}
            disabled
            style={{ cursor: "not-allowed", opacity: 0.8 }}
          >
            <option value="todo">To Do</option>
            <option value="inprogress">In Progress</option>
            <option value="done">Done</option>
          </select>
        </div>

        <div className="modal-field">
          <label className="modal-label">Color</label>
          <div
            className="color-preview"
            style={{ backgroundColor: task.color }}
          />
        </div>
      </div>

      <div className="modal-field">
        <label className="modal-label">Description</label>
        <textarea
          className="modal-textarea"
          value={task.description}
          readOnly
          rows={6}
        />
      </div>

      <div className="modal-actions">
        <button
          type="button"
          className="modal-btn btn-cancel"
          onClick={onClose}
        >
          Close
        </button>
      </div>
    </BaseModal>
  );
};

export default ModalViewTask;
