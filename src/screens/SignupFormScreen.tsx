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
import { useSignup } from '../api';
import { validateSignupForm, getErrorMessage } from '../utils/validation';
import { TokenManager } from '../config/api';
import { useUser } from '../contexts/UserContext';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { withAuthGuard } from '../components/AuthGuards';

type SignupFormNavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  'SignupForm'
>;

const { width: screenWidth, height: screenHeight } = Dimensions.get('window');

const SignupFormScreen: React.FC = () => {
  const navigation = useNavigation<SignupFormNavigationProp>();
  const { setUser } = useUser();
  const [formData, setFormData] = useState({
    phoneNumber: '',
    email: '',
    password: '',
    confirmPassword: '',
    role: 'PLAYER' as 'PLAYER' | 'ORGANIZER' | 'ADMIN',
  });
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [profileImage, setProfileImage] = useState<string | null>(null);

  // API hook
  const signupMutation = useSignup();

  // Animation values
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(50)).current;
  const scaleAnim = useRef(new Animated.Value(0.9)).current;
  const rotateAnim = useRef(new Animated.Value(0)).current;
  const profileScaleAnim = useRef(new Animated.Value(1)).current;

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
    if (signupMutation.isPending) {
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
  }, [signupMutation.isPending]);

  const handleInputChange =
    (field: keyof typeof formData) => (value: string) => {
      setFormData(prev => ({
        ...prev,
        [field]: value,
      }));
      
      // Clear error when user starts typing
      if (formErrors[field]) {
        setFormErrors(prev => ({ ...prev, [field]: '' }));
      }
    };

  const handleGetStarted = async () => {
    // Validate form first
    const validation = validateSignupForm(formData);
    
    if (!validation.isValid) {
      setFormErrors(validation.errors);
      return;
    }

    try {
      // Call the signup API
      console.log('Signup form data:', formData);
      const result = await signupMutation.mutateAsync(formData);
      console.log('Signup result:', result);
      
      // Store token and user data
      if (result.token) {
        await TokenManager.setToken(result.token);
        console.log('Token stored successfully');
      }
      
      if (result.user) {
        await AsyncStorage.setItem('user_data', JSON.stringify(result.user));
        setUser(result.user);
        console.log('User data stored successfully');
      }
      
      // Handle success - your backend returns: { message, user, token }
      Alert.alert(
        'Success',
        result.message || 'Account created successfully!',
        [
          {
            text: 'OK',
            onPress: () => {
              // Navigate directly to main app since user is now logged in
              navigation.replace('MainApp');
            },
          },
        ]
      );
    } catch (error) {
      // Handle error
      console.error('Signup error:', error);
      const errorMessage = getErrorMessage(error);
      Alert.alert('Error', errorMessage);
    }
  };

  const handleProfileUpload = () => {
    // Animate profile button
    Animated.sequence([
      Animated.timing(profileScaleAnim, {
        toValue: 0.95,
        duration: 100,
        useNativeDriver: true,
      }),
      Animated.timing(profileScaleAnim, {
        toValue: 1,
        duration: 100,
        useNativeDriver: true,
      }),
    ]).start();

    // Handle profile image upload
    Alert.alert('Profile Photo', 'Choose how to add your profile photo', [
      { text: 'Camera', onPress: () => console.log('Camera selected') },
      { text: 'Gallery', onPress: () => console.log('Gallery selected') },
      { text: 'Cancel', style: 'cancel' },
    ]);
  };

  const handleBackPress = () => {
    navigation.goBack();
  };

  const getPasswordStrength = (password: string) => {
    let strength = 0;
    if (password.length >= 8) strength++;
    if (/(?=.*[a-z])/.test(password)) strength++;
    if (/(?=.*[A-Z])/.test(password)) strength++;
    if (/(?=.*\d)/.test(password)) strength++;
    if (/(?=.*[@$!%*?&])/.test(password)) strength++;
    return strength;
  };

  const getStrengthColor = (strength: number) => {
    if (strength <= 2) return '#FF6B6B';
    if (strength <= 3) return '#FFA726';
    return COLORS.success;
  };

  const getStrengthText = (strength: number) => {
    if (strength <= 2) return 'Weak';
    if (strength <= 3) return 'Medium';
    return 'Strong';
  };

  const isFormValid =
    formData.phoneNumber.trim() &&
    formData.email.trim() &&
    formData.password.trim() &&
    formData.confirmPassword.trim();
  
  const isLoading = signupMutation.isPending;

  const passwordStrength = getPasswordStrength(formData.password);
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
            <View style={styles.headerTop}>
              <TouchableOpacity
                style={styles.backButton}
                onPress={handleBackPress}
              >
                <Text style={styles.backButtonText}>←</Text>
              </TouchableOpacity>
              <Logo size={60} showText={false} />
            </View>

            <View style={styles.headerContent}>
              <Text style={styles.welcomeText}>Create Account</Text>
              <Text style={styles.subtitleText}>
                Join our gaming community today
              </Text>
            </View>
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
              {/* Profile Upload Section */}
              <View style={styles.profileSection}>
                <Animated.View
                  style={{ transform: [{ scale: profileScaleAnim }] }}
                >
                  <TouchableOpacity
                    style={styles.profileUpload}
                    onPress={handleProfileUpload}
                    activeOpacity={0.8}
                  >
                    <View style={styles.profileImageContainer}>
                      {profileImage ? (
                        <View style={styles.profileImage}>
                          <Text style={styles.profileImageText}>IMG</Text>
                        </View>
                      ) : (
                        <View style={styles.profilePlaceholder}>
                          <Text style={styles.profileIcon}>📷</Text>
                        </View>
                      )}
                      <View style={styles.addButton}>
                        <Text style={styles.addButtonText}>+</Text>
                      </View>
                    </View>
                  </TouchableOpacity>
                </Animated.View>
                <Text style={styles.uploadText}>Add Profile Photo</Text>
                <Text style={styles.uploadSubText}>
                  Upload a clear face image
                </Text>
              </View>

              {/* Form Fields */}
              <View style={styles.inputContainer}>
                <CustomTextInput
                  label="Phone Number"
                  placeholder="+1 (555) 000-0000"
                  value={formData.phoneNumber}
                  onChangeText={handleInputChange('phoneNumber')}
                  keyboardType="phone-pad"
                  error={formErrors.phoneNumber}
                />

                <CustomTextInput
                  label="Email Address"
                  placeholder="Enter your email"
                  value={formData.email}
                  onChangeText={handleInputChange('email')}
                  keyboardType="email-address"
                  autoCapitalize="none"
                  error={formErrors.email}
                />

                <View style={styles.passwordContainer}>
                  <CustomTextInput
                    label="Password"
                    placeholder="Enter your password"
                    value={formData.password}
                    onChangeText={handleInputChange('password')}
                    secureTextEntry={!showPassword}
                    error={formErrors.password}
                  />
                  <TouchableOpacity
                    style={styles.passwordToggle}
                    onPress={() => setShowPassword(!showPassword)}
                  >
                    <Text style={styles.passwordToggleText}>
                      {showPassword ? '👁️' : '👁️‍🗨️'}
                    </Text>
                  </TouchableOpacity>

                  {/* Password Strength Indicator */}
                  {formData.password.length > 0 && (
                    <View style={styles.passwordStrength}>
                      <View style={styles.strengthBar}>
                        <View
                          style={[
                            styles.strengthFill,
                            {
                              width: `${(passwordStrength / 5) * 100}%`,
                              backgroundColor:
                                getStrengthColor(passwordStrength),
                            },
                          ]}
                        />
                      </View>
                      <Text
                        style={[
                          styles.strengthText,
                          { color: getStrengthColor(passwordStrength) },
                        ]}
                      >
                        {getStrengthText(passwordStrength)}
                      </Text>
                    </View>
                  )}
                </View>

                <View style={styles.passwordContainer}>
                  <CustomTextInput
                    label="Confirm Password"
                    placeholder="Confirm your password"
                    value={formData.confirmPassword}
                    onChangeText={handleInputChange('confirmPassword')}
                    secureTextEntry={!showConfirmPassword}
                    error={formErrors.confirmPassword}
                  />
                  <TouchableOpacity
                    style={styles.passwordToggle}
                    onPress={() => setShowConfirmPassword(!showConfirmPassword)}
                  >
                    <Text style={styles.passwordToggleText}>
                      {showConfirmPassword ? '👁️' : '👁️‍🗨️'}
                    </Text>
                  </TouchableOpacity>

                  {/* Password Match Indicator */}
                  {formData.confirmPassword.length > 0 && (
                    <View style={styles.matchIndicator}>
                      <Text
                        style={[
                          styles.matchText,
                          {
                            color:
                              formData.password === formData.confirmPassword
                                ? COLORS.success
                                : '#FF6B6B',
                          },
                        ]}
                      >
                        {formData.password === formData.confirmPassword
                          ? '✓ Passwords match'
                          : '✗ Passwords do not match'}
                      </Text>
                    </View>
                  )}
                </View>
              </View>

              {/* Terms and Conditions */}
              <View style={styles.termsContainer}>
                <Text style={styles.termsText}>
                  By creating an account, you agree to our{' '}
                  <Text style={styles.termsLink}>Terms of Service</Text> and{' '}
                  <Text style={styles.termsLink}>Privacy Policy</Text>
                </Text>
              </View>

              {/* Get Started Button */}
              <TouchableOpacity
                style={[
                  styles.getStartedButton,
                  isFormValid && styles.getStartedButtonActive,
                  isLoading && styles.getStartedButtonLoading,
                ]}
                onPress={handleGetStarted}
                disabled={!isFormValid || isLoading}
                activeOpacity={0.8}
              >
                <View style={styles.buttonContent}>
                  {isLoading ? (
                    <>
                      <Animated.View
                        style={[
                          styles.loadingSpinner,
                          { transform: [{ rotate: spin }] },
                        ]}
                      />
                      <Text
                        style={[
                          styles.getStartedText,
                          styles.getStartedTextActive,
                        ]}
                      >
                        Creating Account...
                      </Text>
                    </>
                  ) : (
                    <>
                      <Text
                        style={[
                          styles.getStartedText,
                          isFormValid && styles.getStartedTextActive,
                        ]}
                      >
                        Create Account
                      </Text>
                      <Text style={styles.buttonArrow}>→</Text>
                    </>
                  )}
                </View>
              </TouchableOpacity>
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
            <View style={styles.loginContainer}>
              <Text style={styles.loginText}>Already have an account?</Text>
              <TouchableOpacity
                onPress={() => navigation.navigate('Login')}
                style={styles.loginButton}
              >
                <Text style={styles.loginButtonText}>Sign In</Text>
              </TouchableOpacity>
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
    top: screenHeight * 0.4,
    left: -75,
  },

  // Header Section
  headerSection: {
    paddingHorizontal: DIMENSIONS.spacing.lg,
    paddingTop: DIMENSIONS.spacing.lg,
    marginBottom: DIMENSIONS.spacing.lg,
  },
  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: DIMENSIONS.spacing.lg,
  },
  backButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: COLORS.surface,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  backButtonText: {
    fontSize: 20,
    color: COLORS.textPrimary,
    fontWeight: FONTS.weights.bold,
  },
  headerContent: {
    alignItems: 'center',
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

  // Profile Upload Section
  profileSection: {
    alignItems: 'center',
    marginBottom: DIMENSIONS.spacing.xl,
  },
  profileUpload: {
    marginBottom: DIMENSIONS.spacing.md,
  },
  profileImageContainer: {
    width: 100,
    height: 100,
    borderRadius: 50,
    position: 'relative',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 6,
  },
  profilePlaceholder: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: COLORS.background,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 3,
    borderColor: COLORS.accent,
    borderStyle: 'dashed',
  },
  profileImage: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: COLORS.accent,
    justifyContent: 'center',
    alignItems: 'center',
  },
  profileImageText: {
    fontSize: FONTS.sizes.md,
    color: COLORS.background,
    fontWeight: FONTS.weights.bold,
  },
  profileIcon: {
    fontSize: 32,
  },
  addButton: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: COLORS.accent,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 3,
    borderColor: COLORS.surface,
  },
  addButtonText: {
    fontSize: 16,
    color: COLORS.background,
    fontWeight: FONTS.weights.bold,
  },
  uploadText: {
    fontSize: FONTS.sizes.md,
    color: COLORS.textPrimary,
    fontWeight: FONTS.weights.semiBold,
    textAlign: 'center',
  },
  uploadSubText: {
    fontSize: FONTS.sizes.sm,
    color: COLORS.textSecondary,
    textAlign: 'center',
    marginTop: 4,
  },

  // Input Container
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

  // Password Strength Indicator
  passwordStrength: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: DIMENSIONS.spacing.sm,
    paddingHorizontal: DIMENSIONS.spacing.sm,
  },
  strengthBar: {
    flex: 1,
    height: 4,
    backgroundColor: 'rgba(0,0,0,0.1)',
    borderRadius: 2,
    overflow: 'hidden',
    marginRight: DIMENSIONS.spacing.sm,
  },
  strengthFill: {
    height: '100%',
    borderRadius: 2,
  },
  strengthText: {
    fontSize: FONTS.sizes.xs,
    fontWeight: FONTS.weights.semiBold,
  },

  // Password Match Indicator
  matchIndicator: {
    marginTop: DIMENSIONS.spacing.sm,
    paddingHorizontal: DIMENSIONS.spacing.sm,
  },
  matchText: {
    fontSize: FONTS.sizes.xs,
    fontWeight: FONTS.weights.medium,
  },

  // Terms Container
  termsContainer: {
    marginBottom: DIMENSIONS.spacing.xl,
  },
  termsText: {
    fontSize: FONTS.sizes.sm,
    color: COLORS.textSecondary,
    textAlign: 'center',
    lineHeight: 20,
  },
  termsLink: {
    color: COLORS.textAccent,
    fontWeight: FONTS.weights.semiBold,
  },

  // Get Started Button
  getStartedButton: {
    height: DIMENSIONS.button.height + 10,
    backgroundColor: COLORS.textSecondary,
    borderRadius: DIMENSIONS.borderRadius.xl,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 6,
  },
  getStartedButtonActive: {
    backgroundColor: COLORS.accent,
    shadowColor: COLORS.accent,
    shadowOpacity: 0.3,
  },
  getStartedButtonLoading: {
    backgroundColor: COLORS.accent,
  },
  buttonContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  getStartedText: {
    fontSize: FONTS.sizes.lg,
    fontWeight: FONTS.weights.bold,
    color: COLORS.background,
  },
  getStartedTextActive: {
    color: COLORS.background,
  },
  buttonArrow: {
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

  // Bottom Section
  bottomSection: {
    paddingHorizontal: DIMENSIONS.spacing.lg,
    paddingTop: DIMENSIONS.spacing.xl,
    paddingBottom: DIMENSIONS.spacing.lg,
  },
  loginContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  loginText: {
    fontSize: FONTS.sizes.md,
    color: COLORS.textSecondary,
    marginRight: DIMENSIONS.spacing.sm,
  },
  loginButton: {
    paddingHorizontal: DIMENSIONS.spacing.md,
    paddingVertical: DIMENSIONS.spacing.sm,
    backgroundColor: COLORS.accent,
    borderRadius: DIMENSIONS.borderRadius.md,
  },
  loginButtonText: {
    fontSize: FONTS.sizes.md,
    color: COLORS.background,
    fontWeight: FONTS.weights.semiBold,
  },
});

export default withAuthGuard(SignupFormScreen);
