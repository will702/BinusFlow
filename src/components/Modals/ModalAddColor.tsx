import React, { useState, useEffect } from "react";
import { useColorStore } from "../../store/colorStore";
import { normalizeHexColor } from "../../utils";
import BaseModal from "./BaseModal";

interface ModalAddColorProps {
  isOpen: boolean;
  onClose: () => void;
}

const ModalAddColor: React.FC<ModalAddColorProps> = ({ isOpen, onClose }) => {
  const { addColor, isValidHex } = useColorStore();
  const [hexValue, setHexValue] = useState("");
  const [hasPreview, setHasPreview] = useState(false);

  // Generate random hex color
  const generateRandomColor = (): string => {
    const letters = "0123456789ABCDEF";
    let color = "#";
    for (let i = 0; i < 6; i++) {
      color += letters[Math.floor(Math.random() * 16)];
    }
    return color;
  };

  const handleRandomColor = () => {
    const randomHex = generateRandomColor();
    setHexValue(randomHex);
  };

  const handleColorPickerChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const colorValue = e.target.value;
    setHexValue(colorValue.toUpperCase());
  };

  useEffect(() => {
    if (hexValue.trim()) {
      const valid = isValidHex(hexValue);
      setHasPreview(valid);
    } else {
      setHasPreview(false);
    }
  }, [hexValue, isValidHex]);

  // Reset form when modal closes
  useEffect(() => {
    if (!isOpen) {
      setHexValue("");
      setHasPreview(false);
    }
  }, [isOpen]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isValidHex(hexValue)) {
      addColor(hexValue);
      onClose();
    }
  };

  const handleCancel = () => {
    onClose();
  };

  const normalizedHex = hexValue.trim() ? normalizeHexColor(hexValue) : "";

  return (
    <BaseModal
      isOpen={isOpen}
      onClose={handleCancel}
      ariaLabelledBy="add-color-title"
    >
      <h2 className="modal-title" id="add-color-title">
        Color
      </h2>

      <form onSubmit={handleSubmit}>
        <div className="modal-field">
          <label className="modal-label" htmlFor="color-hex">
            Color
          </label>
          <div className="color-input-group">
            <input
              id="color-hex"
              type="text"
              className="modal-input color-text-input"
              value={hexValue}
              onChange={(e) => setHexValue(e.target.value.toUpperCase())}
              placeholder="#54C5F9"
              maxLength={9}
            />
            <label htmlFor="color-picker" className="color-picker-wrapper">
              <input
                type="color"
                id="color-picker"
                className="color-picker-input"
                value={normalizedHex || "#000000"}
                onChange={handleColorPickerChange}
                title="Pick a color"
              />
              <span className="color-picker-label">
                <i className="bi bi-palette"></i>
              </span>
            </label>
            <button
              type="button"
              className="random-color-btn"
              onClick={handleRandomColor}
              title="Generate random color"
            >
              <i className="bi bi-shuffle"></i>
              Random
            </button>
          </div>
        </div>

        <div className="modal-field">
          <label className="modal-label">Preview</label>
          <div className="preview-container">
            {hasPreview && normalizedHex ? (
              <div
                className="color-preview-box-modal"
                style={{ backgroundColor: normalizedHex }}
              />
            ) : (
              <div className="no-preview-modal">No Preview Available</div>
            )}
          </div>
        </div>

        <div className="modal-actions">
          <button
            type="button"
            className="modal-btn btn-cancel"
            onClick={handleCancel}
          >
            Cancel
          </button>
          <button
            type="submit"
            className="modal-btn btn-save"
            disabled={!hasPreview}
          >
            Save
          </button>
        </div>
      </form>
    </BaseModal>
  );
};

export default ModalAddColor;
