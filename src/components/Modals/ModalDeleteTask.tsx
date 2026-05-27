import React from "react";
import { Task } from "../../types";
import BaseModal from "./BaseModal";

interface ModalDeleteTaskProps {
  isOpen: boolean;
  task: Task | null;
  onConfirm: () => void;
  onCancel: () => void;
}

const ModalDeleteTask: React.FC<ModalDeleteTaskProps> = ({
  isOpen,
  task,
  onConfirm,
  onCancel,
}) => {
  if (!task) {
    return null;
  }

  return (
    <BaseModal
      isOpen={isOpen}
      onClose={onCancel}
      ariaLabelledBy="delete-task-title"
    >
      <div className="modal-message" id="delete-task-title">
        <p>Are you sure you want to delete this task?</p>
        <p className="warning-text">this action cannot be undone</p>
      </div>

      <div className="modal-actions">
        <button
          type="button"
          className="modal-btn btn-cancel"
          onClick={onCancel}
        >
          Cancel
        </button>
        <button
          type="button"
          className="modal-btn btn-danger"
          onClick={onConfirm}
        >
          Delete
        </button>
      </div>
    </BaseModal>
  );
};

export default ModalDeleteTask;
