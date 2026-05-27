import React, { useState } from "react";
import { useColorStore } from "../../store/colorStore";
import ModalAddColor from "../../components/Modals/ModalAddColor";
import "./Configuration.css";

const Configuration: React.FC = () => {
  const { colors, removeColor } = useColorStore();
  const [isAddColorModalOpen, setIsAddColorModalOpen] = useState(false);

  const handleDeleteColor = (id: string) => {
    
    removeColor(id);
  };

  return (
    <div className="configuration-page">
      <div className="configuration-header">
        <h1>This is configuration page</h1>
      </div>

      <div className="configuration-content">
        <h2>Color list</h2>

        <div className="color-list">
          {colors.map((color) => (
            <div key={color.id} className="color-item">
              <div
                className="color-swatch"
                style={{ backgroundColor: color.hex }}
              />
              <button
                className="color-delete-btn"
                onClick={() => handleDeleteColor(color.id)}
                title="Delete Color"
                type="button"
              >
                <i className="bi bi-x-lg"></i>
              </button>
            </div>
          ))}

          <button
            className="add-color-btn"
            onClick={() => setIsAddColorModalOpen(true)}
          >
            <i className="bi bi-plus-lg add-color-icon"></i>
            <div className="add-color-text">Add Color</div>
          </button>
        </div>
      </div>

      <ModalAddColor
        isOpen={isAddColorModalOpen}
        onClose={() => setIsAddColorModalOpen(false)}
      />
    </div>
  );
};

export default Configuration;
