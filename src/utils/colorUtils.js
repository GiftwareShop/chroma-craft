// src/utils/colorUtils.js
import namer from 'color-namer';

// Cache for color names to improve performance
const colorNameCache = new Map();

/**
 * Convert hex color to RGB
 */
export function hexToRgb(hex) {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return result ? {
    r: parseInt(result[1], 16),
    g: parseInt(result[2], 16),
    b: parseInt(result[3], 16)
  } : null;
}

/**
 * Convert RGB to hex
 */
export function rgbToHex(r, g, b) {
  return "#" + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1);
}

/**
 * Convert RGB to HSL
 */
export function rgbToHsl(r, g, b) {
  r /= 255;
  g /= 255;
  b /= 255;
  
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  let h, s, l = (max + min) / 2;

  if (max === min) {
    h = s = 0; // achromatic
  } else {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    
    switch (max) {
      case r: h = (g - b) / d + (g < b ? 6 : 0); break;
      case g: h = (b - r) / d + 2; break;
      case b: h = (r - g) / d + 4; break;
    }
    h /= 6;
  }

  return {
    h: Math.round(h * 360),
    s: Math.round(s * 100),
    l: Math.round(l * 100)
  };
}

/**
 * Convert HSL to RGB
 */
export function hslToRgb(h, s, l) {
  h /= 360;
  s /= 100;
  l /= 100;

  const hue2rgb = (p, q, t) => {
    if (t < 0) t += 1;
    if (t > 1) t -= 1;
    if (t < 1/6) return p + (q - p) * 6 * t;
    if (t < 1/2) return q;
    if (t < 2/3) return p + (q - p) * (2/3 - t) * 6;
    return p;
  };

  let r, g, b;

  if (s === 0) {
    r = g = b = l; // achromatic
  } else {
    const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
    const p = 2 * l - q;
    r = hue2rgb(p, q, h + 1/3);
    g = hue2rgb(p, q, h);
    b = hue2rgb(p, q, h - 1/3);
  }

  return {
    r: Math.round(r * 255),
    g: Math.round(g * 255),
    b: Math.round(b * 255)
  };
}

/**
 * Calculate the distance between two colors in RGB space
 */
export function colorDistance(color1, color2) {
  const rgb1 = hexToRgb(color1);
  const rgb2 = hexToRgb(color2);
  
  if (!rgb1 || !rgb2) return Infinity;
  
  const rDiff = rgb1.r - rgb2.r;
  const gDiff = rgb1.g - rgb2.g;
  const bDiff = rgb1.b - rgb2.b;
  
  return Math.sqrt(rDiff * rDiff + gDiff * gDiff + bDiff * bDiff);
}

/**
 * Calculate the perceptual distance between two colors using Delta E
 */
export function perceptualColorDistance(color1, color2) {
  const rgb1 = hexToRgb(color1);
  const rgb2 = hexToRgb(color2);
  
  if (!rgb1 || !rgb2) return Infinity;
  
  // Convert to LAB color space (simplified)
  const lab1 = rgbToLab(rgb1.r, rgb1.g, rgb1.b);
  const lab2 = rgbToLab(rgb2.r, rgb2.g, rgb2.b);
  
  const deltaL = lab1.l - lab2.l;
  const deltaA = lab1.a - lab2.a;
  const deltaB = lab1.b - lab2.b;
  
  return Math.sqrt(deltaL * deltaL + deltaA * deltaA + deltaB * deltaB);
}

/**
 * Convert RGB to LAB color space (simplified)
 */
function rgbToLab(r, g, b) {
  // Convert RGB to XYZ
  let x = (r * 0.4124 + g * 0.3576 + b * 0.1805) / 95.047;
  let y = (r * 0.2126 + g * 0.7152 + b * 0.0722) / 100.0;
  let z = (r * 0.0193 + g * 0.1192 + b * 0.9505) / 108.883;

  // Apply gamma correction
  x = x > 0.008856 ? Math.pow(x, 1/3) : (7.787 * x + 16/116);
  y = y > 0.008856 ? Math.pow(y, 1/3) : (7.787 * y + 16/116);
  z = z > 0.008856 ? Math.pow(z, 1/3) : (7.787 * z + 16/116);

  return {
    l: 116 * y - 16,
    a: 500 * (x - y),
    b: 200 * (y - z)
  };
}

/**
 * Find similar colors from a list
 */
export function findSimilarColors(targetColor, colorList, threshold = 50) {
  return colorList
    .map(color => ({
      color,
      distance: perceptualColorDistance(targetColor, color)
    }))
    .filter(item => item.distance <= threshold)
    .sort((a, b) => a.distance - b.distance)
    .map(item => item.color);
}

/**
 * Generate complementary color
 */
export function getComplementaryColor(hex) {
  const rgb = hexToRgb(hex);
  if (!rgb) return null;
  
  const hsl = rgbToHsl(rgb.r, rgb.g, rgb.b);
  const complementaryHsl = {
    h: (hsl.h + 180) % 360,
    s: hsl.s,
    l: hsl.l
  };
  
  const complementaryRgb = hslToRgb(complementaryHsl.h, complementaryHsl.s, complementaryHsl.l);
  return rgbToHex(complementaryRgb.r, complementaryRgb.g, complementaryRgb.b);
}

/**
 * Generate split-complementary colors (complementary ± 30 degrees)
 */
export function getSplitComplementaryColors(hex) {
  const rgb = hexToRgb(hex);
  if (!rgb) return [];
  
  const hsl = rgbToHsl(rgb.r, rgb.g, rgb.b);
  const colors = [];
  
  // Split-complementary colors are 30 degrees on either side of the complementary
  const split1Hue = (hsl.h + 150) % 360; // 180 - 30
  const split2Hue = (hsl.h + 210) % 360; // 180 + 30
  
  const split1Hsl = {
    h: split1Hue,
    s: hsl.s,
    l: hsl.l
  };
  
  const split2Hsl = {
    h: split2Hue,
    s: hsl.s,
    l: hsl.l
  };
  
  const split1Rgb = hslToRgb(split1Hsl.h, split1Hsl.s, split1Hsl.l);
  const split2Rgb = hslToRgb(split2Hsl.h, split2Hsl.s, split2Hsl.l);
  
  colors.push(rgbToHex(split1Rgb.r, split1Rgb.g, split1Rgb.b));
  colors.push(rgbToHex(split2Rgb.r, split2Rgb.g, split2Rgb.b));
  
  return colors;
}

/**
 * Generate analogous colors (colors next to each other on the color wheel)
 */
export function getAnalogousColors(hex, count = 3) {
  const rgb = hexToRgb(hex);
  if (!rgb) return [];
  
  const hsl = rgbToHsl(rgb.r, rgb.g, rgb.b);
  const colors = [];
  
  for (let i = 0; i < count; i++) {
    const hue = (hsl.h + (i - Math.floor(count / 2)) * 30) % 360;
    const analogousHsl = {
      h: hue < 0 ? hue + 360 : hue,
      s: hsl.s,
      l: hsl.l
    };
    
    const analogousRgb = hslToRgb(analogousHsl.h, analogousHsl.s, analogousHsl.l);
    colors.push(rgbToHex(analogousRgb.r, analogousRgb.g, analogousRgb.b));
  }
  
  return colors;
}

/**
 * Generate triadic colors (colors evenly spaced around the color wheel)
 */
export function getTriadicColors(hex) {
  const rgb = hexToRgb(hex);
  if (!rgb) return [];
  
  const hsl = rgbToHsl(rgb.r, rgb.g, rgb.b);
  const colors = [];
  
  for (let i = 0; i < 3; i++) {
    const hue = (hsl.h + i * 120) % 360;
    const triadicHsl = {
      h: hue,
      s: hsl.s,
      l: hsl.l
    };
    
    const triadicRgb = hslToRgb(triadicHsl.h, triadicHsl.s, triadicHsl.l);
    colors.push(rgbToHex(triadicRgb.r, triadicRgb.g, triadicRgb.b));
  }
  
  return colors;
}

/**
 * Generate monochromatic colors (same hue, different saturation/lightness)
 */
export function getMonochromaticColors(hex, count = 5) {
  const rgb = hexToRgb(hex);
  if (!rgb) return [];
  
  const hsl = rgbToHsl(rgb.r, rgb.g, rgb.b);
  const colors = [];
  
  for (let i = 0; i < count; i++) {
    const lightness = Math.max(10, Math.min(90, hsl.l + (i - Math.floor(count / 2)) * 15));
    const monochromaticHsl = {
      h: hsl.h,
      s: Math.max(20, Math.min(100, hsl.s + (i - Math.floor(count / 2)) * 10)),
      l: lightness
    };
    
    const monochromaticRgb = hslToRgb(monochromaticHsl.h, monochromaticHsl.s, monochromaticHsl.l);
    colors.push(rgbToHex(monochromaticRgb.r, monochromaticRgb.g, monochromaticRgb.b));
  }
  
  return colors;
}

/**
 * Get color name from hex using color-namer library with caching
 */
export function getColorName(hex) {
  // Ensure hex has # prefix and normalize to uppercase for consistent caching
  const colorHex = hex.startsWith('#') ? hex.toUpperCase() : `#${hex.toUpperCase()}`;
  
  // Check cache first
  if (colorNameCache.has(colorHex)) {
    return colorNameCache.get(colorHex);
  }
  
  let colorName;
  
  try {
    // Get color names from multiple sources
    const names = namer(colorHex);
    
    // Try different naming schemes in order of preference
    if (names.ntc && names.ntc[0] && names.ntc[0].name) {
      colorName = names.ntc[0].name;
    } else if (names.pantone && names.pantone[0] && names.pantone[0].name) {
      colorName = names.pantone[0].name;
    } else if (names.x11 && names.x11[0] && names.x11[0].name) {
      colorName = names.x11[0].name;
    } else if (names.roygbiv && names.roygbiv[0] && names.roygbiv[0].name) {
      colorName = names.roygbiv[0].name;
    } else {
      // Fallback to basic color detection if library fails
      colorName = getBasicColorName(hex);
    }
  } catch (error) {
    console.warn('Color naming failed:', error);
    colorName = getBasicColorName(hex);
  }
  
  // Cache the result
  colorNameCache.set(colorHex, colorName);
  
  return colorName;
}

/**
 * Clear the color name cache
 */
export function clearColorNameCache() {
  colorNameCache.clear();
}

/**
 * Get cache statistics
 */
export function getColorNameCacheStats() {
  return {
    size: colorNameCache.size,
    entries: Array.from(colorNameCache.entries())
  };
}

/**
 * Preload common color names into cache
 */
export function preloadCommonColors() {
  const commonColors = [
    '#FF0000', '#00FF00', '#0000FF', '#FFFF00', '#FF00FF', '#00FFFF',
    '#FFFFFF', '#000000', '#808080', '#FFA500', '#800080', '#008000',
    '#FFC0CB', '#A52A2A', '#000080', '#FFD700', '#C0C0C0', '#800000'
  ];
  
  commonColors.forEach(color => {
    if (!colorNameCache.has(color)) {
      getColorName(color);
    }
  });
}

/**
 * Fallback basic color name detection
 */
function getBasicColorName(hex) {
  const rgb = hexToRgb(hex);
  if (!rgb) return 'Unknown';
  
  const { r, g, b } = rgb;
  
  // Basic color name mapping
  if (r > 200 && g < 100 && b < 100) return 'Red';
  if (r < 100 && g > 200 && b < 100) return 'Green';
  if (r < 100 && g < 100 && b > 200) return 'Blue';
  if (r > 200 && g > 200 && b < 100) return 'Yellow';
  if (r > 200 && g < 100 && b > 200) return 'Magenta';
  if (r < 100 && g > 200 && b > 200) return 'Cyan';
  if (r > 200 && g > 200 && b > 200) return 'White';
  if (r < 50 && g < 50 && b < 50) return 'Black';
  if (r > 150 && g > 150 && b > 150) return 'Light Gray';
  if (r > 100 && g > 100 && b > 100) return 'Gray';
  if (r > 200 && g > 150 && b < 100) return 'Orange';
  if (r > 150 && g < 100 && b > 150) return 'Purple';
  if (r < 100 && g > 150 && b < 100) return 'Dark Green';
  if (r > 150 && g > 100 && b < 100) return 'Lime';
  if (r < 100 && g < 100 && b > 150) return 'Dark Blue';
  if (r > 150 && g < 100 && b < 100) return 'Dark Red';
  
  return 'Mixed';
}

/**
 * Check if a color is light or dark
 */
export function isLightColor(hex) {
  const rgb = hexToRgb(hex);
  if (!rgb) return false;
  
  // Calculate relative luminance
  const luminance = (0.299 * rgb.r + 0.587 * rgb.g + 0.114 * rgb.b) / 255;
  return luminance > 0.5;
}

/**
 * Get contrasting text color (black or white)
 */
export function getContrastingTextColor(hex) {
  return isLightColor(hex) ? '#000000' : '#ffffff';
}
