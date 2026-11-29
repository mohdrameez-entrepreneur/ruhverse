import { Platform } from 'react-native';

export const Fonts = {
  display: Platform.select({ ios: 'Georgia', android: 'serif', default: 'serif' }),
  displayBold: Platform.select({ ios: 'Georgia-Bold', android: 'serif', default: 'serif' }),
  body: Platform.select({ ios: 'System', android: 'sans-serif', default: 'sans-serif' }),
  bodyMedium: Platform.select({ ios: 'System', android: 'sans-serif-medium', default: 'sans-serif' }),
};

export const LightColors = {
  // Brand Islamic Palette (Refined Light Mode)
  primary: '#164E33',        // Deep Imperial Emerald (High contrast > 8.5:1)
  primaryLight: '#2D7A52',   // Medium Emerald
  primaryDark: '#0E3422',    // Deep Forest Pine
  primaryGlow: 'rgba(22, 78, 51, 0.12)',
  primaryTint: '#E8F5EE',    // Soft Mint-Emerald Tint

  gold: '#C59B27',           // Classic Warm Brushed Gold
  goldLight: '#F6EDD2',      // Soft Champagne Gold
  goldDark: '#A68019',       // Deep Rich Gold
  goldSoft: 'rgba(197, 155, 39, 0.18)',

  // Backgrounds & Surfaces (Warm Ivory & Clean White)
  background: '#FAF8F5',     // Warm Ivory Background
  cream: '#FAF8F5',
  surface: '#FFFFFF',        // Pure White Card Surface
  surfaceElevated: '#F3F2EB',// Subtle Warm Surface
  surfaceBorder: 'rgba(22, 78, 51, 0.1)', // Soft Crisp Border
  white: '#FFFFFF',

  // Text Colors (High Contrast Typography)
  text: '#132219',           // Deep Forest Charcoal (Headings)
  textMain: '#28372E',       // Crisp Readable Body Text (> 9:1 contrast)
  textSecondary: '#596B60',  // Muted Secondary Text (WCAG AA > 4.7:1)
  textTertiary: '#7A8C81',   // Footnote & Timestamp Gray
  textArabic: '#0E3422',     // Deep Quran Arabic Text

  // Glassmorphism & Translucency Tokens
  glassSurface: 'rgba(255, 255, 255, 0.92)',
  glassSurfaceLight: 'rgba(255, 255, 255, 0.78)',
  glassBorder: 'rgba(255, 255, 255, 0.95)',
  glassBorderSubtle: 'rgba(22, 78, 51, 0.1)',
  glassNav: 'rgba(255, 255, 255, 0.95)',
  glassEmerald: 'rgba(22, 78, 51, 0.08)',
  glassGold: 'rgba(197, 155, 39, 0.12)',

  // Shadow Colors
  shadowColor: '#164E33',

  // Status Colors
  success: '#164E33',
  error: '#DC2626',
  warning: '#C59B27',
  info: '#1E40AF',

  gradientStart: '#164E33',
  gradientEnd: '#0E3422',
};

export const DarkColors = {
  // Brand Islamic Dark Mode Palette (Serene Obsidian & Luminous Mint)
  primary: '#34D399',        // Luminous Mint/Emerald (> 11:1 on dark surfaces)
  primaryLight: '#6EE7B7',   // Bright Mint
  primaryDark: '#10B981',    // Deep Rich Emerald
  primaryGlow: 'rgba(52, 211, 153, 0.22)',
  primaryTint: 'rgba(52, 211, 153, 0.14)',

  gold: '#E5C158',           // Warm Luminous Champagne Gold
  goldLight: '#FEF08A',      // Soft Warm Gold
  goldDark: '#D4AF37',       // Deep Gold
  goldSoft: 'rgba(229, 193, 88, 0.18)',

  background: '#0B110E',     // Deep Serene Obsidian Emerald
  cream: '#121C16',
  surface: '#121C16',        // Deep Slate Forest Glass Card
  surfaceElevated: '#17231C',
  surfaceBorder: 'rgba(255, 255, 255, 0.08)',
  white: '#FFFFFF',

  text: '#F2F7F4',           // Bright Off-White for Headings (> 14:1 contrast)
  textMain: '#DDE6E0',       // High Contrast Reading Text (> 12:1 contrast)
  textSecondary: '#95A69B',  // Clean Muted Text (> 5.2:1 contrast)
  textTertiary: '#6B7F72',   // Footnote & Metadata Muted Text
  textArabic: '#86EFAC',     // Luminous Soft Mint for Arabic

  glassSurface: 'rgba(18, 27, 22, 0.90)',
  glassSurfaceLight: 'rgba(18, 27, 22, 0.75)',
  glassBorder: 'rgba(229, 193, 88, 0.22)',
  glassBorderSubtle: 'rgba(255, 255, 255, 0.08)',
  glassNav: 'rgba(11, 17, 14, 0.95)',
  glassEmerald: 'rgba(52, 211, 153, 0.14)',
  glassGold: 'rgba(229, 193, 88, 0.18)',

  shadowColor: '#000000',

  success: '#34D399',
  error: '#EF4444',
  warning: '#F59E0B',
  info: '#3B82F6',

  gradientStart: '#163825',
  gradientEnd: '#0B110E',
};

// Default export for existing components (defaults to Dark mode)
export const Colors = DarkColors;
