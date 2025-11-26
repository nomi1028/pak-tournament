import { Dimensions } from 'react-native';

const { width, height } = Dimensions.get('window');

export const DIMENSIONS = {
  // Screen dimensions
  screenWidth: width,
  screenHeight: height,

  // Common spacing
  spacing: {
    xs: 4,
    sm: 8,
    md: 16,
    lg: 24,
    xl: 32,
    xxl: 48,
  },

  // Border radius
  borderRadius: {
    sm: 4,
    md: 8,
    lg: 12,
    xl: 16,
    round: 50,
  },

  // Component sizes
  button: {
    height: 48,
    width: width * 0.8,
  },

  input: {
    height: 48,
  },

  logo: {
    width: 120,
    height: 120,
  },
};
