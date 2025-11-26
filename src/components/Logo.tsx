import React from 'react';
import { View, Text, StyleSheet, Image } from 'react-native';
import { COLORS, FONTS, DIMENSIONS } from '../constants';

interface LogoProps {
  size?: number;
  showText?: boolean;
}

const Logo: React.FC<LogoProps> = ({
  size = DIMENSIONS.logo.width,
  showText = true,
}) => {
  return (
    <View style={styles.container}>
      {/* Logo Image */}
      {size > 0 && (
        <Image
          source={require('../assets/logo.png')}
          style={[styles.logoImage, { width: size, height: size }]}
          resizeMode="contain"
        />
      )}

      {showText && (
        <Text style={styles.logoText}>Welcome to Pakistan Tournament</Text>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoImage: {
    shadowColor: COLORS.accent,
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  logoText: {
    marginTop: DIMENSIONS.spacing.lg,
    fontSize: FONTS.sizes.lg,
    fontWeight: FONTS.weights.semiBold,
    color: COLORS.textPrimary,
    textAlign: 'center',
    letterSpacing: 1,
  },
});

export default Logo;
