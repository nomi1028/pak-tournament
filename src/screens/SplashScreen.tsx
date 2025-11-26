import React, { useEffect, useRef } from 'react';
import { View, StyleSheet, Animated, Easing } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { COLORS, DIMENSIONS } from '../constants';
import Logo from '../components/Logo';
import { RootStackParamList } from '../navigation/AppNavigator';

type SplashScreenNavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  'Splash'
>;

const SplashScreen: React.FC = () => {
  const navigation = useNavigation<SplashScreenNavigationProp>();
  const rotateAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    // Create sequence of left-right rotations like most apps
    const createRotationSequence = () => {
      return Animated.sequence([
        // Start with a small delay
        Animated.delay(300),

        // Rotate right (clockwise) to 15 degrees
        Animated.timing(rotateAnim, {
          toValue: 0.042, // 15 degrees / 360 degrees
          duration: 600,
          easing: Easing.out(Easing.quad),
          useNativeDriver: true,
        }),

        // Rotate left (counter-clockwise) to -15 degrees
        Animated.timing(rotateAnim, {
          toValue: -0.042, // -15 degrees / 360 degrees
          duration: 800,
          easing: Easing.inOut(Easing.quad),
          useNativeDriver: true,
        }),

        // Rotate right again to 10 degrees
        Animated.timing(rotateAnim, {
          toValue: 0.028, // 10 degrees / 360 degrees
          duration: 700,
          easing: Easing.inOut(Easing.quad),
          useNativeDriver: true,
        }),

        // Rotate left to -10 degrees
        Animated.timing(rotateAnim, {
          toValue: -0.028, // -10 degrees / 360 degrees
          duration: 600,
          easing: Easing.inOut(Easing.quad),
          useNativeDriver: true,
        }),

        // Finally settle back to center (0 degrees)
        Animated.timing(rotateAnim, {
          toValue: 0,
          duration: 500,
          easing: Easing.out(Easing.back(1.7)),
          useNativeDriver: true,
        }),
      ]);
    };

    // Start the rotation animation
    const rotationAnimation = createRotationSequence();
    rotationAnimation.start();

    // Navigate to onboarding screen after 4 seconds total
    const navigationTimer = setTimeout(() => {
      navigation.replace('Onboarding');
    }, 4000);

    return () => {
      rotationAnimation.stop();
      clearTimeout(navigationTimer);
    };
  }, [rotateAnim, navigation]);

  const rotateInterpolate = rotateAnim.interpolate({
    inputRange: [-1, 1],
    outputRange: ['-360deg', '360deg'],
  });

  return (
    <View style={styles.container}>
      <Animated.View
        style={[
          styles.logoContainer,
          {
            transform: [{ rotate: rotateInterpolate }],
          },
        ]}
      >
        <Logo size={150} showText={false} />
      </Animated.View>

      <View style={styles.textContainer}>
        <Logo size={0} showText={true} />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: DIMENSIONS.spacing.lg,
  },
  logoContainer: {
    marginBottom: DIMENSIONS.spacing.xxl,
  },
  textContainer: {
    alignItems: 'center',
  },
});

export default SplashScreen;
