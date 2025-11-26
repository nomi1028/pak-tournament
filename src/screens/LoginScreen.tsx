import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  ScrollView,
  Alert,
  Animated,
  Dimensions,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { COLORS, FONTS, DIMENSIONS } from '../constants';
import Logo from '../components/Logo';
import CustomTextInput from '../components/CustomTextInput';
import { RootStackParamList } from '../navigation/AppNavigator';
import { useLogin } from '../api';
import { getErrorMessage } from '../utils/validation';
import { TokenManager } from '../config/api';
import { useUser } from '../contexts/UserContext';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { withAuthGuard } from '../components/AuthGuards';

type LoginNavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  'Login'
>;

const { width: screenWidth, height: screenHeight } = Dimensions.get('window');

const LoginScreen: React.FC = () => {
  const navigation = useNavigation<LoginNavigationProp>();
  const { setUser } = useUser();
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });
  const [showPassword, setShowPassword] = useState(false);

  // API hook
  const loginMutation = useLogin();

  // Animation values
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(50)).current;
  const scaleAnim = useRef(new Animated.Value(0.9)).current;
  const rotateAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    // Entry animations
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
      Animated.spring(scaleAnim, {
        toValue: 1,
        tension: 50,
        friction: 7,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  useEffect(() => {
    if (loginMutation.isPending) {
      const rotateAnimation = Animated.loop(
        Animated.timing(rotateAnim, {
          toValue: 1,
          duration: 1000,
          useNativeDriver: true,
        }),
      );
      rotateAnimation.start();
      return () => rotateAnimation.stop();
    } else {
      rotateAnim.setValue(0);
    }
  }, [loginMutation.isPending]);

  const handleInputChange =
    (field: keyof typeof formData) => (value: string) => {
      setFormData(prev => ({
        ...prev,
        [field]: value,
      }));
    };

  const handleLogin = async () => {
    if (!formData.email.trim() || !formData.password.trim()) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }

    // Basic email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      Alert.alert('Error', 'Please enter a valid email address');
      return;
    }

    try {
      // Call the login API
      console.log('formData', formData);
      const result = await loginMutation.mutateAsync(formData);

      // Store token and user data
      if (result.token) {
        await TokenManager.setToken(result.token);
      }
      
      if (result.user) {
        await AsyncStorage.setItem('user_data', JSON.stringify(result.user));
        setUser(result.user);
      }
      
      // Handle success - your backend returns: { message, user, token }
      Alert.alert(
        'Success',
        result.message || 'Login successful!',
        [
          {
            text: 'OK',
            onPress: () => {
              // Navigate to main app after successful login
              navigation.replace('MainApp');
            },
          },
        ]
      );
    } catch (error) {
      // Handle error
      const errorMessage = getErrorMessage(error);
      Alert.alert('Error', errorMessage);
    }
  };

  const handleSignupNavigation = () => {
    navigation.navigate('SocialSignup');
  };

  const handleForgotPassword = () => {
    Alert.alert(
      'Forgot Password',
      'Password reset functionality will be implemented soon.',
      [{ text: 'OK' }],
    );
  };

  const isFormValid = formData.email.trim() && formData.password.trim();
  const isLoading = loginMutation.isPending;

  const spin = rotateAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '360deg'],
  });

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.keyboardView}
      >
        <ScrollView
          style={styles.scrollView}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >
          {/* Animated Background Elements */}
          <View style={styles.backgroundElements}>
            <View style={[styles.circleElement, styles.circle1]} />
            <View style={[styles.circleElement, styles.circle2]} />
            <View style={[styles.circleElement, styles.circle3]} />
          </View>

          {/* Header Section */}
          <Animated.View
            style={[
              styles.headerSection,
              {
                opacity: fadeAnim,
                transform: [{ translateY: slideAnim }, { scale: scaleAnim }],
              },
            ]}
          >
            <View style={styles.logoContainer}>
              <Logo size={80} showText={false} />
              <View style={styles.logoGlow} />
            </View>
            <Text style={styles.welcomeText}>Welcome Back</Text>
            <Text style={styles.subtitleText}>
              Sign in to continue your journey
            </Text>
          </Animated.View>

          {/* Form Container */}
          <Animated.View
            style={[
              styles.formContainer,
              {
                opacity: fadeAnim,
                transform: [{ translateY: slideAnim }],
              },
            ]}
          >
            <View style={styles.formCard}>
              <Text style={styles.formTitle}>Login</Text>

              <View style={styles.inputContainer}>
                <CustomTextInput
                  label="Email Address"
                  placeholder="Enter your email"
                  value={formData.email}
                  onChangeText={handleInputChange('email')}
                  keyboardType="email-address"
                  autoCapitalize="none"
                />

                <View style={styles.passwordContainer}>
                  <CustomTextInput
                    label="Password"
                    placeholder="Enter your password"
                    value={formData.password}
                    onChangeText={handleInputChange('password')}
                    secureTextEntry={!showPassword}
                  />
                  <TouchableOpacity
                    style={styles.passwordToggle}
                    onPress={() => setShowPassword(!showPassword)}
                  >
                    <Text style={styles.passwordToggleText}>
                      {showPassword ? '👁️' : '👁️‍🗨️'}
                    </Text>
                  </TouchableOpacity>
                </View>
              </View>

              {/* Forgot Password Link */}
              <TouchableOpacity
                onPress={handleForgotPassword}
                style={styles.forgotPasswordLink}
              >
                <Text style={styles.forgotPasswordText}>Forgot Password?</Text>
              </TouchableOpacity>

              {/* Login Button */}
              <TouchableOpacity
                style={[
                  styles.loginButton,
                  isFormValid && styles.loginButtonActive,
                  isLoading && styles.loginButtonLoading,
                ]}
                onPress={handleLogin}
                disabled={!isFormValid || isLoading}
                activeOpacity={0.8}
              >
                <View style={styles.loginButtonContent}>
                  {isLoading ? (
                    <>
                      <Animated.View
                        style={[
                          styles.loadingSpinner,
                          { transform: [{ rotate: spin }] },
                        ]}
                      />
                      <Text style={[styles.loginText, styles.loginTextActive]}>
                        Signing In...
                      </Text>
                    </>
                  ) : (
                    <>
                      <Text
                        style={[
                          styles.loginText,
                          isFormValid && styles.loginTextActive,
                        ]}
                      >
                        Sign In
                      </Text>
                      <Text style={styles.loginArrow}>→</Text>
                    </>
                  )}
                </View>
              </TouchableOpacity>

              {/* Divider */}
              <View style={styles.divider}>
                <View style={styles.dividerLine} />
                <Text style={styles.dividerText}>OR</Text>
                <View style={styles.dividerLine} />
              </View>

              {/* Social Login Options */}
              <View style={styles.socialContainer}>
                <TouchableOpacity style={styles.socialButton}>
                  <Text style={styles.socialButtonText}>📧</Text>
                  <Text style={styles.socialButtonLabel}>Google</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.socialButton}>
                  <Text style={styles.socialButtonText}>📱</Text>
                  <Text style={styles.socialButtonLabel}>Apple</Text>
                </TouchableOpacity>
              </View>
            </View>
          </Animated.View>

          {/* Bottom Section */}
          <Animated.View
            style={[
              styles.bottomSection,
              {
                opacity: fadeAnim,
                transform: [{ translateY: slideAnim }],
              },
            ]}
          >
            <View style={styles.signupContainer}>
              <Text style={styles.signupText}>Don't have an account?</Text>
              <TouchableOpacity
                onPress={handleSignupNavigation}
                style={styles.signupButton}
              >
                <Text style={styles.signupButtonText}>Create Account</Text>
              </TouchableOpacity>
            </View>

            {/* Footer */}
            <View style={styles.footer}>
              <Text style={styles.footerText}>
                By signing in, you agree to our Terms & Privacy Policy
              </Text>
            </View>
          </Animated.View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  keyboardView: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    paddingBottom: 40,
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
    opacity: 0.05,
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
  circle3: {
    width: 150,
    height: 150,
    backgroundColor: COLORS.textAccent,
    top: screenHeight * 0.3,
    left: -75,
  },

  // Header Section
  headerSection: {
    alignItems: 'center',
    paddingTop: DIMENSIONS.spacing.xl * 2,
    paddingHorizontal: DIMENSIONS.spacing.lg,
    marginBottom: DIMENSIONS.spacing.xl,
  },
  logoContainer: {
    position: 'relative',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: DIMENSIONS.spacing.lg,
  },
  logoGlow: {
    position: 'absolute',
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: COLORS.accent,
    opacity: 0.1,
    transform: [{ scale: 1.5 }],
  },
  welcomeText: {
    fontSize: FONTS.sizes.title,
    fontWeight: FONTS.weights.bold,
    color: COLORS.textPrimary,
    marginBottom: DIMENSIONS.spacing.sm,
    textAlign: 'center',
  },
  subtitleText: {
    fontSize: FONTS.sizes.md,
    color: COLORS.textSecondary,
    textAlign: 'center',
    lineHeight: 22,
  },

  // Form Container
  formContainer: {
    flex: 1,
    paddingHorizontal: DIMENSIONS.spacing.lg,
    justifyContent: 'center',
  },
  formCard: {
    backgroundColor: COLORS.surface,
    borderRadius: DIMENSIONS.borderRadius.xl,
    padding: DIMENSIONS.spacing.xl,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.1,
    shadowRadius: 20,
    elevation: 10,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
  },
  formTitle: {
    fontSize: FONTS.sizes.xl,
    fontWeight: FONTS.weights.bold,
    color: COLORS.textPrimary,
    textAlign: 'center',
    marginBottom: DIMENSIONS.spacing.xl,
  },
  inputContainer: {
    marginBottom: DIMENSIONS.spacing.lg,
  },
  passwordContainer: {
    position: 'relative',
  },
  passwordToggle: {
    position: 'absolute',
    right: DIMENSIONS.spacing.md,
    top: '70%',
    transform: [{ translateY: -12 }],
    zIndex: 1,
  },
  passwordToggleText: {
    fontSize: 18,
  },

  // Forgot Password
  forgotPasswordLink: {
    alignSelf: 'flex-end',
    marginBottom: DIMENSIONS.spacing.xl,
  },
  forgotPasswordText: {
    fontSize: FONTS.sizes.sm,
    color: COLORS.textAccent,
    fontWeight: FONTS.weights.medium,
  },

  // Login Button
  loginButton: {
    height: DIMENSIONS.button.height + 10,
    backgroundColor: COLORS.textSecondary,
    borderRadius: DIMENSIONS.borderRadius.xl,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: DIMENSIONS.spacing.xl,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 6,
  },
  loginButtonActive: {
    backgroundColor: COLORS.accent,
    shadowColor: COLORS.accent,
    shadowOpacity: 0.3,
  },
  loginButtonLoading: {
    backgroundColor: COLORS.accent,
  },
  loginButtonContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  loginText: {
    fontSize: FONTS.sizes.lg,
    fontWeight: FONTS.weights.bold,
    color: COLORS.background,
  },
  loginTextActive: {
    color: COLORS.background,
  },
  loginArrow: {
    fontSize: FONTS.sizes.lg,
    fontWeight: FONTS.weights.bold,
    color: COLORS.background,
    marginLeft: DIMENSIONS.spacing.sm,
  },
  loadingSpinner: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: COLORS.background,
    borderTopColor: 'transparent',
    marginRight: DIMENSIONS.spacing.sm,
  },

  // Divider
  divider: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: DIMENSIONS.spacing.xl,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: COLORS.textSecondary,
    opacity: 0.3,
  },
  dividerText: {
    fontSize: FONTS.sizes.sm,
    color: COLORS.textSecondary,
    marginHorizontal: DIMENSIONS.spacing.md,
    fontWeight: FONTS.weights.medium,
  },

  // Social Login
  socialContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: DIMENSIONS.spacing.lg,
  },
  socialButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.background,
    borderRadius: DIMENSIONS.borderRadius.lg,
    paddingVertical: DIMENSIONS.spacing.md,
    marginHorizontal: DIMENSIONS.spacing.xs,
    borderWidth: 1,
    borderColor: 'rgba(0,0,0,0.1)',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  socialButtonText: {
    fontSize: 20,
    marginRight: DIMENSIONS.spacing.xs,
  },
  socialButtonLabel: {
    fontSize: FONTS.sizes.md,
    color: COLORS.textPrimary,
    fontWeight: FONTS.weights.medium,
  },

  // Bottom Section
  bottomSection: {
    paddingHorizontal: DIMENSIONS.spacing.lg,
    paddingTop: DIMENSIONS.spacing.xl,
  },
  signupContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: DIMENSIONS.spacing.lg,
  },
  signupText: {
    fontSize: FONTS.sizes.md,
    color: COLORS.textSecondary,
    marginRight: DIMENSIONS.spacing.sm,
  },
  signupButton: {
    paddingHorizontal: DIMENSIONS.spacing.md,
    paddingVertical: DIMENSIONS.spacing.sm,
    backgroundColor: COLORS.accent,
    borderRadius: DIMENSIONS.borderRadius.md,
  },
  signupButtonText: {
    fontSize: FONTS.sizes.md,
    color: COLORS.background,
    fontWeight: FONTS.weights.semiBold,
  },

  // Footer
  footer: {
    alignItems: 'center',
    paddingBottom: DIMENSIONS.spacing.lg,
  },
  footerText: {
    fontSize: FONTS.sizes.xs,
    color: COLORS.textSecondary,
    textAlign: 'center',
    lineHeight: 18,
    opacity: 0.8,
  },
});

export default withAuthGuard(LoginScreen);
