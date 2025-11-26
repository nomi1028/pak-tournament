import React, { useRef, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  Image,
  TouchableOpacity,
  Animated,
  Dimensions,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { COLORS, FONTS, DIMENSIONS } from '../constants';
import Logo from '../components/Logo';
import { RootStackParamList } from '../navigation/AppNavigator';
import { withAuthGuard } from '../components/AuthGuards';

type OnboardingScreenNavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  'Onboarding'
>;

const { width: screenWidth, height: screenHeight } = Dimensions.get('window');

const OnboardingScreen: React.FC = () => {
  const navigation = useNavigation<OnboardingScreenNavigationProp>();

  // Animation values
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(50)).current;
  const bounceAnim = useRef(new Animated.Value(0)).current;
  const gameIconAnimations = useRef([
    new Animated.Value(0),
    new Animated.Value(0),
    new Animated.Value(0),
  ]).current;

  useEffect(() => {
    // Entry animations
    Animated.sequence([
      Animated.parallel([
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: 1000,
          useNativeDriver: true,
        }),
        Animated.timing(slideAnim, {
          toValue: 0,
          duration: 800,
          useNativeDriver: true,
        }),
      ]),
      // Game icons staggered animation
      Animated.stagger(150, [
        ...gameIconAnimations.map(anim =>
          Animated.spring(anim, {
            toValue: 1,
            tension: 60,
            friction: 8,
            useNativeDriver: true,
          }),
        ),
      ]),
    ]).start();

    // Continuous bounce animation for swipe icon
    const bounceAnimation = Animated.loop(
      Animated.sequence([
        Animated.timing(bounceAnim, {
          toValue: 1,
          duration: 1500,
          useNativeDriver: true,
        }),
        Animated.timing(bounceAnim, {
          toValue: 0,
          duration: 1500,
          useNativeDriver: true,
        }),
      ]),
    );
    bounceAnimation.start();

    return () => bounceAnimation.stop();
  }, []);

  const handleSignUpPress = () => {
    navigation.navigate('SocialSignup');
  };

  const handleMorePress = () => {
    navigation.navigate('Login');
  };

  const bounceTranslate = bounceAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [0, -10],
  });

  return (
    <SafeAreaView style={styles.container}>
      {/* Animated Background Elements */}
      <View style={styles.backgroundElements}>
        <View style={[styles.circleElement, styles.circle1]} />
        <View style={[styles.circleElement, styles.circle2]} />
        <View style={[styles.circleElement, styles.circle3]} />
      </View>

      <View style={styles.content}>
        {/* Enhanced Logo Section */}
        <Animated.View
          style={[
            styles.logoSection,
            {
              opacity: fadeAnim,
              transform: [{ translateY: slideAnim }],
            },
          ]}
        >
          <View style={styles.logoContainer}>
            <View style={styles.logoGlow} />
            <Logo size={120} showText={false} />
          </View>
          <Text style={styles.welcomeText}>Welcome to Gaming Hub</Text>
          <Text style={styles.taglineText}>
            Your ultimate gaming destination
          </Text>
        </Animated.View>

        {/* Enhanced Swipe Section */}
        <Animated.View
          style={[
            styles.swipeSection,
            {
              opacity: fadeAnim,
              transform: [{ translateY: slideAnim }],
            },
          ]}
        >
          <Animated.View
            style={[
              styles.swipeIconContainer,
              {
                transform: [{ translateY: bounceTranslate }],
              },
            ]}
          >
            <TouchableOpacity
              style={styles.swipeIcon}
              onPress={handleMorePress}
              activeOpacity={0.8}
            >
              <Text style={styles.arrowUp}>↑</Text>
            </TouchableOpacity>
          </Animated.View>
          <TouchableOpacity onPress={handleMorePress} activeOpacity={0.7}>
            <Text style={styles.swipeText}>Swipe up to login</Text>
          </TouchableOpacity>
          <View style={styles.swipeHint}>
            <View style={styles.swipeIndicator} />
          </View>
        </Animated.View>

        {/* Enhanced Game Icons */}
        <Animated.View
          style={[
            styles.gameSection,
            {
              opacity: fadeAnim,
            },
          ]}
        >
          <Text style={styles.gameSectionTitle}>Featured Games</Text>
          <View style={styles.gameIconsContainer}>
            {[
              { source: require('../assets/fight.png'), name: 'Fight' },
              { source: require('../assets/fast.png'), name: 'Racing' },
              { source: require('../assets/pubg.png'), name: 'PUBG' },
            ].map((game, index) => (
              <Animated.View
                key={index}
                style={[
                  styles.gameIconWrapper,
                  {
                    opacity: gameIconAnimations[index],
                    transform: [
                      {
                        scale: gameIconAnimations[index].interpolate({
                          inputRange: [0, 1],
                          outputRange: [0.5, 1],
                        }),
                      },
                    ],
                  },
                ]}
              >
                <TouchableOpacity
                  style={styles.gameIconButton}
                  activeOpacity={0.8}
                >
                  <View style={styles.gameIcon}>
                    <Image
                      source={game.source}
                      style={styles.gameIconImage}
                      resizeMode="contain"
                    />
                  </View>
                  <Text style={styles.gameIconLabel}>{game.name}</Text>
                </TouchableOpacity>
              </Animated.View>
            ))}
          </View>
        </Animated.View>

        {/* Enhanced Bottom Buttons */}
        <Animated.View
          style={[
            styles.bottomSection,
            {
              opacity: fadeAnim,
              transform: [{ translateY: slideAnim }],
            },
          ]}
        >
          <View style={styles.bottomButtons}>
            <TouchableOpacity
              style={styles.moreButton}
              onPress={handleMorePress}
              activeOpacity={0.8}
            >
              <Text style={styles.moreText}>More</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.signUpButton}
              onPress={handleSignUpPress}
              activeOpacity={0.8}
            >
              <Text style={styles.signUpText}>Sign Up</Text>
              <Text style={styles.signUpArrow}>→</Text>
            </TouchableOpacity>
          </View>

          {/* Footer */}
          <View style={styles.footer}>
            <Text style={styles.footerText}>
              Join thousands of gamers worldwide
            </Text>
          </View>
        </Animated.View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  content: {
    flex: 1,
    paddingHorizontal: DIMENSIONS.spacing.lg,
  },

  // Background Elements
  backgroundElements: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    overflow: 'hidden',
  },
  circleElement: {
    position: 'absolute',
    borderRadius: 1000,
    opacity: 0.03,
  },
  circle1: {
    width: 350,
    height: 350,
    backgroundColor: COLORS.accent,
    top: -175,
    right: -175,
  },
  circle2: {
    width: 250,
    height: 250,
    backgroundColor: COLORS.success,
    bottom: -125,
    left: -125,
  },
  circle3: {
    width: 180,
    height: 180,
    backgroundColor: COLORS.textAccent,
    top: screenHeight * 0.4,
    right: -90,
  },

  // Enhanced Logo Section
  logoSection: {
    alignItems: 'center',
    paddingTop: DIMENSIONS.spacing.xxl * 1.5,
    flex: 0.35,
    justifyContent: 'center',
  },
  logoContainer: {
    position: 'relative',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: DIMENSIONS.spacing.lg,
  },
  logoGlow: {
    position: 'absolute',
    width: 160,
    height: 160,
    borderRadius: 80,
    backgroundColor: COLORS.accent,
    opacity: 0.08,
    transform: [{ scale: 1.3 }],
  },
  welcomeText: {
    fontSize: FONTS.sizes.xl,
    fontWeight: FONTS.weights.bold,
    color: COLORS.textPrimary,
    marginBottom: DIMENSIONS.spacing.sm,
    textAlign: 'center',
  },
  taglineText: {
    fontSize: FONTS.sizes.md,
    color: COLORS.textSecondary,
    textAlign: 'center',
    lineHeight: 22,
  },

  // Enhanced Swipe Section
  swipeSection: {
    alignItems: 'center',
    flex: 0.25,
    justifyContent: 'center',
  },
  swipeIconContainer: {
    marginBottom: DIMENSIONS.spacing.md,
  },
  swipeIcon: {
    width: 70,
    height: 70,
    borderRadius: 35,
    backgroundColor: COLORS.surface,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 6,
    borderWidth: 2,
    borderColor: 'rgba(255,255,255,0.1)',
  },
  arrowUp: {
    fontSize: 28,
    color: COLORS.accent,
    fontWeight: FONTS.weights.bold,
  },
  swipeText: {
    fontSize: FONTS.sizes.md,
    color: COLORS.textPrimary,
    fontWeight: FONTS.weights.medium,
    marginBottom: DIMENSIONS.spacing.sm,
  },
  swipeHint: {
    alignItems: 'center',
  },
  swipeIndicator: {
    width: 40,
    height: 3,
    backgroundColor: COLORS.accent,
    borderRadius: 2,
    opacity: 0.6,
  },

  // Enhanced Game Section
  gameSection: {
    flex: 0.25,
    justifyContent: 'center',
  },
  gameSectionTitle: {
    fontSize: FONTS.sizes.lg,
    fontWeight: FONTS.weights.bold,
    color: COLORS.textPrimary,
    textAlign: 'center',
    marginBottom: DIMENSIONS.spacing.lg,
  },
  gameIconsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
  },
  gameIconWrapper: {
    alignItems: 'center',
  },
  gameIconButton: {
    alignItems: 'center',
  },
  gameIcon: {
    width: 70,
    height: 70,
    borderRadius: 35,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: COLORS.surface,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 6,
    borderWidth: 2,
    borderColor: 'rgba(255,255,255,0.1)',
    marginBottom: DIMENSIONS.spacing.sm,
  },
  gameIconImage: {
    width: 45,
    height: 45,
    borderRadius: 22,
  },
  gameIconLabel: {
    fontSize: FONTS.sizes.xs,
    color: COLORS.textSecondary,
    fontWeight: FONTS.weights.medium,
    textAlign: 'center',
  },

  // Enhanced Bottom Section
  bottomSection: {
    flex: 0.15,
    justifyContent: 'flex-end',
    paddingBottom: DIMENSIONS.spacing.xl,
  },
  bottomButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: DIMENSIONS.spacing.lg,
  },
  moreButton: {
    paddingHorizontal: DIMENSIONS.spacing.lg,
    paddingVertical: DIMENSIONS.spacing.md,
    backgroundColor: COLORS.surface,
    borderRadius: DIMENSIONS.borderRadius.lg,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  moreText: {
    fontSize: FONTS.sizes.lg,
    color: COLORS.textPrimary,
    fontWeight: FONTS.weights.semiBold,
  },
  signUpButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: DIMENSIONS.spacing.xl,
    paddingVertical: DIMENSIONS.spacing.md,
    backgroundColor: COLORS.accent,
    borderRadius: DIMENSIONS.borderRadius.lg,
    shadowColor: COLORS.accent,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },
  signUpText: {
    fontSize: FONTS.sizes.lg,
    color: COLORS.background,
    fontWeight: FONTS.weights.bold,
    marginRight: DIMENSIONS.spacing.sm,
  },
  signUpArrow: {
    fontSize: FONTS.sizes.lg,
    color: COLORS.background,
    fontWeight: FONTS.weights.bold,
  },

  // Footer
  footer: {
    alignItems: 'center',
  },
  footerText: {
    fontSize: FONTS.sizes.sm,
    color: COLORS.textSecondary,
    textAlign: 'center',
    opacity: 0.8,
  },
});

export default withAuthGuard(OnboardingScreen);
