import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { COLORS, FONTS, DIMENSIONS } from '../constants';
import Logo from '../components/Logo';
import { RootStackParamList } from '../navigation/AppNavigator';

type CongratulationsNavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  'Congratulations'
>;

const CongratulationsScreen: React.FC = () => {
  const navigation = useNavigation<CongratulationsNavigationProp>();

  const handleGetStarted = () => {
    // Navigate to main app with bottom tabs
    navigation.replace('MainApp');
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        {/* Header with Logo */}
        <View style={styles.header}>
          <Logo size={100} showText={false} />
        </View>

        {/* Success Message Section */}
        <View style={styles.messageContainer}>
          {/* Success Icon */}
          <View style={styles.successIcon}>
            <Text style={styles.checkmark}>✓</Text>
          </View>

          {/* Congratulations Text */}
          <Text style={styles.congratsTitle}>Congratulations!</Text>

          {/* Success Message */}
          <Text style={styles.successMessage}>
            Your account has been successfully created and verified.
          </Text>

          {/* Welcome Message */}
          <Text style={styles.welcomeMessage}>
            Welcome to Pakistan Tournament!{'\n'}
            Get ready to compete and win amazing prizes.
          </Text>
        </View>

        {/* Get Started Button */}
        <View style={styles.buttonContainer}>
          <TouchableOpacity
            style={styles.getStartedButton}
            onPress={handleGetStarted}
          >
            <Text style={styles.getStartedText}>Get Started</Text>
          </TouchableOpacity>
        </View>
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
    justifyContent: 'space-between',
  },
  header: {
    alignItems: 'center',
    paddingTop: DIMENSIONS.spacing.xl,
    flex: 0.25,
    justifyContent: 'center',
  },
  messageContainer: {
    flex: 0.6,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: DIMENSIONS.spacing.md,
  },
  successIcon: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: COLORS.success,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: DIMENSIONS.spacing.xl,
    shadowColor: COLORS.success,
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  checkmark: {
    fontSize: 40,
    color: COLORS.white,
    fontWeight: FONTS.weights.bold,
  },
  congratsTitle: {
    fontSize: FONTS.sizes.header,
    fontWeight: FONTS.weights.bold,
    color: COLORS.textPrimary,
    marginBottom: DIMENSIONS.spacing.lg,
    textAlign: 'center',
  },
  successMessage: {
    fontSize: FONTS.sizes.lg,
    color: COLORS.textSecondary,
    textAlign: 'center',
    marginBottom: DIMENSIONS.spacing.lg,
    lineHeight: 24,
  },
  welcomeMessage: {
    fontSize: FONTS.sizes.md,
    color: COLORS.accent,
    textAlign: 'center',
    lineHeight: 22,
    fontWeight: FONTS.weights.medium,
  },
  buttonContainer: {
    flex: 0.15,
    justifyContent: 'center',
    alignItems: 'center',
  },
  getStartedButton: {
    width: DIMENSIONS.screenWidth * 0.85,
    height: DIMENSIONS.button.height,
    backgroundColor: COLORS.accent,
    borderRadius: DIMENSIONS.borderRadius.lg,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: DIMENSIONS.spacing.xl,
    shadowColor: COLORS.accent,
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  getStartedText: {
    fontSize: FONTS.sizes.lg,
    fontWeight: FONTS.weights.bold,
    color: COLORS.background,
  },
});

export default CongratulationsScreen;
