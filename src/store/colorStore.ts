import { create } from 'zustand';
import { Color } from '../types';
import { useTaskStore } from './taskStore';

interface ColorStore {
  colors: Color[];
  defaultColor: string;
  addColor: (hex: string) => void;
  removeColor: (id: string) => void;
  deleteColor: (id: string) => string | undefined; // Keep for backward compatibility
  isValidHex: (hex: string) => boolean;
}

export const useColorStore = create<ColorStore>((set, get) => ({
  colors: [
    { id: '1', hex: '#000000' }, // Black
    { id: '2', hex: '#FF0000' }, // Red
    { id: '3', hex: '#00FF00' }, // Green
  ],
  defaultColor: '#D9D9D9', // Light gray as default
  
  addColor: (hex) => {
    const trimmedHex = hex.trim();
    if (!get().isValidHex(trimmedHex)) {
      return;
    }
    // Normalize hex: convert short hex to full hex and ensure uppercase
    let hexWithoutHash = trimmedHex.startsWith('#') 
      ? trimmedHex.substring(1) 
      : trimmedHex;
    hexWithoutHash = hexWithoutHash.toUpperCase();

    // Convert short hex (3 or 4 chars) to full hex (6 or 8 chars)
    if (hexWithoutHash.length === 3) {
      hexWithoutHash =
        hexWithoutHash[0] +
        hexWithoutHash[0] +
        hexWithoutHash[1] +
        hexWithoutHash[1] +
        hexWithoutHash[2] +
        hexWithoutHash[2];
    } else if (hexWithoutHash.length === 4) {
      hexWithoutHash =
        hexWithoutHash[0] +
        hexWithoutHash[0] +
        hexWithoutHash[1] +
        hexWithoutHash[1] +
        hexWithoutHash[2] +
        hexWithoutHash[2] +
        hexWithoutHash[3] +
        hexWithoutHash[3];
    }

    // For 8 character hex (RGBA), use only first 6 for color storage
    if (hexWithoutHash.length === 8) {
      hexWithoutHash = hexWithoutHash.substring(0, 6);
    }

    const normalizedHex = `#${hexWithoutHash}`;
    const newColor: Color = {
      id: Date.now().toString() + Math.random().toString(36).substr(2, 9),
      hex: normalizedHex,
    };
    set((state) => ({ colors: [...state.colors, newColor] }));
  },
  
  removeColor: (id) => {
    const deletedColor = get().colors.find((c) => c.id === id);
    if (!deletedColor) return;

    // Remove color from store
    set((state) => ({
      colors: state.colors.filter((color) => color.id !== id),
    }));

    // Update all tasks using this color to default color
    const { defaultColor } = get();
    useTaskStore.getState().updateColorForDeletedColor(
      deletedColor.hex,
      defaultColor
    );
  },

  deleteColor: (id) => {
    const deletedColor = get().colors.find((c) => c.id === id);
    set((state) => ({
      colors: state.colors.filter((color) => color.id !== id),
    }));
    
    // Return deleted color hex for task store to handle
    return deletedColor?.hex;
  },
  
  isValidHex: (hex) => {
    const trimmedHex = hex.trim();
    // Support 3, 4, 6, or 8 character hex codes (with or without #)
    // Remove # if present for validation
    const hexWithoutHash = trimmedHex.startsWith('#')
      ? trimmedHex.substring(1)
      : trimmedHex;
    
    // Check if length is valid (3, 4, 6, or 8) and contains only hex characters
    const validLengths = [3, 4, 6, 8];
    if (!validLengths.includes(hexWithoutHash.length)) {
      return false;
    }
    
    const hexPattern = /^[0-9A-Fa-f]+$/;
    return hexPattern.test(hexWithoutHash);
  },
}));

