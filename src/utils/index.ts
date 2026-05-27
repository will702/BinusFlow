export const isValidHexColor = (hex: string): boolean => {
  const hexPattern = /^#?[0-9A-Fa-f]{6}$/;
  return hexPattern.test(hex.trim());
};

export const normalizeHexColor = (hex: string): string => {
  const trimmed = hex.trim();
  let hexWithoutHash = trimmed.startsWith('#') ? trimmed.substring(1) : trimmed;
  hexWithoutHash = hexWithoutHash.toUpperCase();

  // Convert short hex (3 or 4 chars) to full hex (6 or 8 chars)
  if (hexWithoutHash.length === 3) {
    // RGB -> RRGGBB
    hexWithoutHash =
      hexWithoutHash[0] +
      hexWithoutHash[0] +
      hexWithoutHash[1] +
      hexWithoutHash[1] +
      hexWithoutHash[2] +
      hexWithoutHash[2];
  } else if (hexWithoutHash.length === 4) {
    // RGBA -> RRGGBBAA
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

  // For 8 character hex (RGBA), use only first 6 for color display
  if (hexWithoutHash.length === 8) {
    hexWithoutHash = hexWithoutHash.substring(0, 6);
  }

  return `#${hexWithoutHash}`;
};

export const getContrastColor = (hexColor: string): string => {
  // Remove # if present
  const hex = hexColor.replace('#', '');
  
  // Convert to RGB
  const r = parseInt(hex.substring(0, 2), 16);
  const g = parseInt(hex.substring(2, 4), 16);
  const b = parseInt(hex.substring(4, 6), 16);
  
  // Calculate brightness using relative luminance formula
  const brightness = (r * 299 + g * 587 + b * 114) / 1000;
  
  // Return black for light colors, white for dark colors
  return brightness > 128 ? '#333333' : '#ffffff';
};

