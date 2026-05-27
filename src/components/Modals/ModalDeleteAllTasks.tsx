import React from "react";
import BaseModal from "./BaseModal";

interface ModalDeleteAllTasksProps {
  isOpen: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}

const ModalDeleteAllTasks: React.FC<ModalDeleteAllTasksProps> = ({
  isOpen,
  onConfirm,
  onCancel,
}) => {
  return (
    <BaseModal
      isOpen={isOpen}
      onClose={onCancel}
      ariaLabelledBy="delete-all-title"
    >
      <div className="modal-message" id="delete-all-title">
        <p>
          Are you sure you want to delete all the tasks?{" "}
          <span className="warning-text">
            this action will delete all existing tasks
          </span>
        </p>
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

export default ModalDeleteAllTasks;
