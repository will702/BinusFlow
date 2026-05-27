import React, { useState, useEffect } from "react";
import { useTaskStore } from "../../store/taskStore";
import { useColorStore } from "../../store/colorStore";
import { TaskStatus } from "../../types";
import BaseModal from "./BaseModal";

interface ModalCreateTaskProps {
  isOpen: boolean;
  onClose: () => void;
}

const ModalCreateTask: React.FC<ModalCreateTaskProps> = ({
  isOpen,
  onClose,
}) => {
  const { addTask } = useTaskStore();
  const { colors, defaultColor } = useColorStore();
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [status, setStatus] = useState<TaskStatus>("todo");
  const [selectedColor, setSelectedColor] = useState(
    colors.length > 0 ? colors[0].hex : defaultColor
  );
  const [showColorPicker, setShowColorPicker] = useState(false);

  // Reset form when modal closes
  useEffect(() => {
    if (!isOpen) {
      setTitle("");
      setDescription("");
      setStatus("todo");
      setSelectedColor(colors.length > 0 ? colors[0].hex : defaultColor);
      setShowColorPicker(false);
    }
  }, [isOpen, colors, defaultColor]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    addTask({
      title: title.trim(),
      description: description.trim(),
      status,
      color: selectedColor,
    });

    onClose();
  };

  const handleCancel = () => {
    onClose();
  };

  return (
    <BaseModal
      isOpen={isOpen}
      onClose={handleCancel}
      ariaLabelledBy="create-task-title"
    >
      <form onSubmit={handleSubmit}>
        <h2 className="modal-title" id="create-task-title">
          Create New Task
        </h2>

        <div className="modal-field">
          <label className="modal-label" htmlFor="task-title">
            Title
          </label>
          <input
            id="task-title"
            type="text"
            className="modal-input"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Task Title Create 1"
            required
          />
        </div>

        <div className="modal-field-row">
          <div className="modal-field">
            <label className="modal-label" htmlFor="task-status">
              Status
            </label>
            <select
              id="task-status"
              className="modal-select"
              value={status}
              onChange={(e) => setStatus(e.target.value as TaskStatus)}
            >
              <option value="todo">To Do</option>
              <option value="inprogress">In Progress</option>
              <option value="done">Done</option>
            </select>
          </div>

          <div className="modal-field">
            <label className="modal-label">Color</label>
            <div className="color-picker-container">
              <div
                className="color-preview"
                style={{ backgroundColor: selectedColor }}
                onClick={() => setShowColorPicker(!showColorPicker)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setShowColorPicker(!showColorPicker);
                  }
                }}
              />
              {showColorPicker && (
                <div className="color-picker-dropdown">
                  <div className="color-options">
                    {colors.map((color) => (
                      <div
                        key={color.id}
                        className={`color-option ${
                          selectedColor === color.hex ? "selected" : ""
                        }`}
                        style={{ backgroundColor: color.hex }}
                        onClick={() => {
                          setSelectedColor(color.hex);
                          setShowColorPicker(false);
                        }}
                        role="button"
                        tabIndex={0}
                        onKeyDown={(e) => {
                          if (e.key === "Enter" || e.key === " ") {
                            e.preventDefault();
                            setSelectedColor(color.hex);
                            setShowColorPicker(false);
                          }
                        }}
                      >
                        {selectedColor === color.hex && (
                          <i className="bi bi-check-lg"></i>
                        )}
                      </div>
                    ))}
                  </div>
                  <div className="color-picker-divider"></div>
                  <div className="color-picker-empty"></div>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="modal-field">
          <label className="modal-label" htmlFor="task-description">
            Description
          </label>
          <textarea
            id="task-description"
            className="modal-textarea"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Task Description Create 1"
            rows={4}
          />
        </div>

        <div className="modal-actions">
          <button
            type="button"
            className="modal-btn btn-cancel"
            onClick={handleCancel}
          >
            Cancel
          </button>
          <button type="submit" className="modal-btn btn-save">
            Save
          </button>
        </div>
      </form>
    </BaseModal>
  );
};

export default ModalCreateTask;
