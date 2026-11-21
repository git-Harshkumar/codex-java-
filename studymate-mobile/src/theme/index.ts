export const Colors = {
  bg: '#FAF6EC',            // Cream background
  text: '#1A1A1A',          // Deep black for borders and text
  lavender: '#C9B8F5',      // Lavender card surface
  orange: '#F5A868',        // Vibrant orange action color
  butter: '#F5D876',        // Warm butter yellow
  mint: '#8FD6B0',          // Fresh mint green (success)
  error: '#FFCDD2',         // Soft red (error)
  white: '#FFFFFF',         // Crisp card white
  grayDark: '#333333',      // Dark slate
  grayMedium: '#888888',    // Neutral gray
  grayLight: '#E0E0E0',     // Light divider gray
};

export const Borders = {
  width: 2.5,
  color: Colors.text,
  radiusSmall: 8,
  radiusMedium: 16,
  radiusLarge: 24,
  radiusPill: 999,
};

export const Shadows = {
  neo: {
    borderWidth: 2.5,
    borderColor: Colors.text,
    elevation: 4,
    shadowColor: Colors.text,
    shadowOffset: { width: 4, height: 4 },
    shadowOpacity: 1,
    shadowRadius: 0,
  },
  neoSm: {
    borderWidth: 2,
    borderColor: Colors.text,
    elevation: 2,
    shadowColor: Colors.text,
    shadowOffset: { width: 2.5, height: 2.5 },
    shadowOpacity: 1,
    shadowRadius: 0,
  },
};

