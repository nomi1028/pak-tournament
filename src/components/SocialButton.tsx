import React from 'react';
import { TouchableOpacity, Text, StyleSheet, View, Image } from 'react-native';
import { COLORS, FONTS, DIMENSIONS } from '../constants';

interface SocialButtonProps {
  title: string;
  backgroundColor: string;
  textColor: string;
  iconComponent?: React.ReactNode;
  onPress: () => void;
}

const SocialButton: React.FC<SocialButtonProps> = ({
  title,
  backgroundColor,
  textColor,
  iconComponent,
  onPress,
}) => {
  return (
    <TouchableOpacity
      style={[styles.button, { backgroundColor }]}
      onPress={onPress}
      activeOpacity={0.8}
    >
      <View style={styles.content}>
        {iconComponent && (
          <View style={styles.iconContainer}>{iconComponent}</View>
        )}
        <Text style={[styles.buttonText, { color: textColor }]}>{title}</Text>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    width: DIMENSIONS.screenWidth * 0.8,
    height: DIMENSIONS.button.height,
    borderRadius: DIMENSIONS.borderRadius.lg,
    marginVertical: DIMENSIONS.spacing.sm,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  content: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: DIMENSIONS.spacing.lg,
  },
  iconContainer: {
    marginRight: DIMENSIONS.spacing.md,
  },
  buttonText: {
    fontSize: FONTS.sizes.md,
    fontWeight: FONTS.weights.medium,
    flex: 1,
    textAlign: 'center',
  },
});

export default SocialButton;
