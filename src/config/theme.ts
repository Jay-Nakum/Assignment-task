// Theme Configuration
export const theme = {
  // Colors
  colors: {
    // Background Colors
    background: {
      main: 'bg-gray-100',
      card: 'bg-white',
      header: 'bg-gray-50',
      appointment: '#CBDDEE', // Custom color for style prop
      white: 'bg-white',
      gray50: 'bg-gray-50',
      gray100: 'bg-gray-100',
      gray200: 'bg-gray-200',
      transparent: 'bg-transparent',
      overlay: 'rgba(0, 0, 0, 0.5)', // For mobile overlay
    },
    
    // Text Colors
    text: {
      primary: 'text-gray-900',
      secondary: 'text-gray-700',
      muted: 'text-gray-500',
      light: 'text-gray-400',
      button: 'text-[#667085]',
      buttonActive: 'text-black',
      gray600: 'text-gray-600',
      white: 'text-white',
      black: 'text-black',
    },
    
    // Border Colors
    border: {
      light: 'border-gray-200',
      medium: 'border-gray-300',
      dark: 'border-gray-400',
      gray200: 'border-gray-200',
      gray300: 'border-gray-300',
      white: 'border-white',
      blue400: 'border-blue-400',
    },
    
    // Button Colors
    button: {
      active: {
        bg: 'bg-[#EEEFF1]',
        text: 'text-black',
      },
      normal: {
        bg: 'bg-transparent',
        text: 'text-[#667085]',
        hover: 'hover:text-black',
      },
    },
    
    // Team Member Colors (for style props)
    team: {
      orange: '#FFA500',
      green: '#22C55E',
      cyan: '#06B6D4',
      blue: '#3B82F6',
      purple: '#8B5CF6',
      pink: '#EC4899',
      amber: '#F59E0B',
      red: '#EF4444',
      indigo: '#6366F1',
      emerald: '#10B981',
      yellow: '#EAB308',
    },

    // CSS Custom Properties (for globals.css)
    cssVars: {
      background: '#ffffff',
      foreground: '#171717',
      backgroundDark: '#0a0a0a',
      foregroundDark: '#ededed',
    },

    // Raw Color Values (for style props)
    raw: {
      white: '#ffffff',
      black: '#000000',
      gray200: '#E5E7EB',
      gray500: '#6B7280',
      gray700: '#374151',
      gray800: '#1F2937',
      buttonActive: '#EEEFF1',
      buttonText: '#667085',
      appointment: '#CBDDEE',
      overlay: 'rgba(0, 0, 0, 0.5)',
    },
  },
  

  
  // Typography
  typography: {
    // Font Sizes
    fontSize: {
      xs: 'text-xs',
      sm: 'text-sm',
      base: 'text-base',
      lg: 'text-lg',
    },

    // Font Weights
    fontWeight: {
      normal: 'font-normal',
      medium: 'font-medium',
      semibold: 'font-semibold',
      bold: 'font-bold',
    },
  },
  

} as const;

// Helper function to combine classes
export const cn = (...classes: (string | undefined | null | false)[]): string => {
  return classes.filter(Boolean).join(' ');
};

// Helper function to get raw color values
export const getColor = (colorPath: string): string => {
  const paths = colorPath.split('.');
  let value: any = theme.colors;

  for (const path of paths) {
    value = value[path];
    if (value === undefined) {
      console.warn(`Color path "${colorPath}" not found in theme`);
      return '';
    }
  }

  return value;
};

// Type definitions for better TypeScript support
export type ThemeColors = typeof theme.colors;
export type ThemeTypography = typeof theme.typography;
