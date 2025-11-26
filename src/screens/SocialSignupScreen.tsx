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
import SocialButton from '../components/SocialButton';
import { RootStackParamList } from '../navigation/AppNavigator';
import { withAuthGuard } from '../components/AuthGuards';

type SocialSignupNavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  'SocialSignup'
>;

const { width: screenWidth, height: screenHeight } = Dimensions.get('window');

const SocialSignupScreen: React.FC = () => {
  const navigation = useNavigation<SocialSignupNavigationProp>();

  // Simple fade animation
  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 800,
      useNativeDriver: true,
    }).start();
  }, []);

  const handleGoogleSignup = () => {
    console.log('Google Signup pressed');
  };

  const handleFacebookSignup = () => {
    console.log('Facebook Signup pressed');
  };

  const handleEmailSignup = () => {
    navigation.navigate('SignupForm');
  };

  const handleLoginNavigation = () => {
    navigation.navigate('Login');
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Subtle Background Elements */}
      <View style={styles.backgroundElements}>
        <View style={[styles.circleElement, styles.circle1]} />
        <View style={[styles.circleElement, styles.circle2]} />
      </View>

      <Animated.View style={[styles.content, { opacity: fadeAnim }]}>
        {/* Header with logo and title */}
        <View style={styles.header}>
          <Logo size={80} showText={false} />
          <Text style={styles.title}>Sign Up</Text>
          <Text style={styles.subtitle}>Choose your preferred method</Text>
        </View>

        {/* Social Signup Buttons */}
        <View style={styles.buttonsContainer}>
          <View style={styles.buttonWrapper}>
            <TouchableOpacity
              style={[styles.socialButton, styles.googleButton]}
              onPress={handleGoogleSignup}
              activeOpacity={0.8}
            >
              <View style={styles.googleIcon}>
                <Text style={styles.googleIconText}>G</Text>
              </View>
              <Text style={styles.googleButtonText}>Google Signup</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.buttonWrapper}>
            <TouchableOpacity
              style={[styles.socialButton, styles.facebookButton]}
              onPress={handleFacebookSignup}
              activeOpacity={0.8}
            >
              <View style={styles.facebookIcon}>
                <Text style={styles.facebookIconText}>f</Text>
              </View>
              <Text style={styles.facebookButtonText}>Facebook Signup</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.buttonWrapper}>
            <TouchableOpacity
              style={[styles.socialButton, styles.emailButton]}
              onPress={handleEmailSignup}
              activeOpacity={0.8}
            >
              <View style={styles.emailIcon}>
                <Text style={styles.emailIconText}>✉</Text>
              </View>
              <Text style={styles.emailButtonText}>Email signup</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Login Link */}
        <View style={styles.loginSection}>
          <TouchableOpacity
            style={styles.loginContainer}
            onPress={handleLoginNavigation}
          >
            <Text style={styles.loginText}>Already have an account? </Text>
            <Text style={styles.loginLink}>Sign In</Text>
          </TouchableOpacity>
        </View>

        {/* Game Icons at bottom */}
        <View style={styles.gameIconsContainer}>
          <TouchableOpacity style={styles.gameIcon}>
            <Image
              source={require('../assets/fight.png')}
              style={styles.gameIconImage}
              resizeMode="contain"
            />
          </TouchableOpacity>

          <TouchableOpacity style={styles.gameIcon}>
            <Image
              source={require('../assets/fast.png')}
              style={styles.gameIconImage}
              resizeMode="contain"
            />
          </TouchableOpacity>

          <TouchableOpacity style={styles.gameIcon}>
            <Image
              source={require('../assets/pubg.png')}
              style={styles.gameIconImage}
              resizeMode="contain"
            />
          </TouchableOpacity>
        </View>
      </Animated.View>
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
    justifyContent: 'space-between',
  },

  // Subtle Background Elements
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
    width: 300,
    height: 300,
    backgroundColor: COLORS.accent,
    top: -150,
    right: -150,
  },
  circle2: {
    width: 200,
    height: 200,
    backgroundColor: COLORS.success,
    bottom: -100,
    left: -100,
  },

  // Header Section
  header: {
    alignItems: 'center',
    paddingTop: DIMENSIONS.spacing.xl * 1.5,
    paddingBottom: DIMENSIONS.spacing.lg,
  },
  title: {
    fontSize: FONTS.sizes.title,
    fontWeight: FONTS.weights.bold,
    color: COLORS.textPrimary,
    marginTop: DIMENSIONS.spacing.md,
    marginBottom: DIMENSIONS.spacing.sm,
  },
  subtitle: {
    fontSize: FONTS.sizes.md,
    color: COLORS.textSecondary,
    textAlign: 'center',
  },

  // Buttons Section
  buttonsContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: DIMENSIONS.spacing.xl,
  },
  buttonWrapper: {
    width: '100%',
    marginBottom: DIMENSIONS.spacing.lg,
  },
  socialButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-start',
    paddingHorizontal: DIMENSIONS.spacing.lg,
    paddingVertical: DIMENSIONS.spacing.lg,
    borderRadius: DIMENSIONS.borderRadius.lg,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 4,
    minHeight: 56,
  },

  // Google Button
  googleButton: {
    backgroundColor: '#4CAF50',
  },
  googleIcon: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: DIMENSIONS.spacing.lg,
  },
  googleIconText: {
    color: '#4285F4',
    fontSize: 16,
    fontWeight: FONTS.weights.bold,
  },
  googleButtonText: {
    fontSize: FONTS.sizes.lg,
    fontWeight: FONTS.weights.semiBold,
    color: '#FFFFFF',
    flex: 1,
  },

  // Facebook Button
  facebookButton: {
    backgroundColor: '#1877F2',
  },
  facebookIcon: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: DIMENSIONS.spacing.lg,
  },
  facebookIconText: {
    color: '#1877F2',
    fontSize: 18,
    fontWeight: FONTS.weights.bold,
  },
  facebookButtonText: {
    fontSize: FONTS.sizes.lg,
    fontWeight: FONTS.weights.semiBold,
    color: '#FFFFFF',
    flex: 1,
  },

  // Email Button
  emailButton: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1.5,
    borderColor: COLORS.accent,
  },
  emailIcon: {
    width: 28,
    height: 28,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: DIMENSIONS.spacing.lg,
  },
  emailIconText: {
    color: COLORS.primary,
    fontSize: 18,
  },
  emailButtonText: {
    fontSize: FONTS.sizes.lg,
    fontWeight: FONTS.weights.semiBold,
    color: COLORS.primary,
    flex: 1,
  },

  // Login Section
  loginSection: {
    alignItems: 'center',
    paddingVertical: DIMENSIONS.spacing.lg,
  },
  loginContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  loginText: {
    fontSize: FONTS.sizes.md,
    color: COLORS.textSecondary,
  },
  loginLink: {
    fontSize: FONTS.sizes.md,
    color: COLORS.accent,
    fontWeight: FONTS.weights.semiBold,
  },

  // Game Icons Section
  gameIconsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    paddingBottom: DIMENSIONS.spacing.xl,
    paddingHorizontal: DIMENSIONS.spacing.xl,
  },
  gameIcon: {
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: COLORS.surface,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  gameIconImage: {
    width: 40,
    height: 40,
    borderRadius: 20,
  },
});

export default withAuthGuard(SocialSignupScreen);
