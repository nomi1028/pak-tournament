import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  TextInput,
  Alert,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { COLORS, FONTS, DIMENSIONS } from '../constants';
import Logo from '../components/Logo';
import { RootStackParamList } from '../navigation/AppNavigator';
import { withAuthGuard } from '../components/AuthGuards';

type OTPNavigationProp = NativeStackNavigationProp<RootStackParamList, 'OTP'>;

const OTPScreen: React.FC = () => {
  const navigation = useNavigation<OTPNavigationProp>();
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [isLoading, setIsLoading] = useState(false);
  const inputRefs = useRef<(TextInput | null)[]>([]);

  const handleOTPChange = (value: string, index: number) => {
    if (value.length > 1) return; // Prevent multiple characters

    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    // Auto-focus next input
    if (value !== '' && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyPress = (key: string, index: number) => {
    if (key === 'Backspace' && otp[index] === '' && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handleConfirm = async () => {
    const otpString = otp.join('');

    if (otpString.length !== 6) {
      Alert.alert('Error', 'Please enter all 6 digits of the OTP');
      return;
    }

    setIsLoading(true);

    // Simulate OTP verification
    setTimeout(() => {
      setIsLoading(false);
      // Navigate to congratulations screen
      navigation.navigate('Congratulations');
    }, 2000);
  };

  const handleResendOTP = () => {
    Alert.alert('OTP Sent', 'A new OTP has been sent to your phone/email');
    setOtp(['', '', '', '', '', '']);
    inputRefs.current[0]?.focus();
  };

  const isOTPComplete = otp.every(digit => digit !== '');

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        {/* Header */}
        <View style={styles.header}>
          <Logo size={80} showText={false} />
          <Text style={styles.title}>OTP Verification</Text>
          <Text style={styles.subtitle}>
            Enter the 6-digit code sent to your{'\n'}phone number and email
          </Text>
        </View>

        {/* OTP Input Fields */}
        <View style={styles.otpContainer}>
          {otp.map((digit, index) => (
            <TextInput
              key={index}
              ref={ref => {
                inputRefs.current[index] = ref;
              }}
              style={[styles.otpInput, digit !== '' && styles.otpInputFilled]}
              value={digit}
              onChangeText={value => handleOTPChange(value, index)}
              onKeyPress={({ nativeEvent: { key } }) =>
                handleKeyPress(key, index)
              }
              keyboardType="numeric"
              maxLength={1}
              textAlign="center"
              selectTextOnFocus
            />
          ))}
        </View>

        {/* Timer and Resend */}
        <View style={styles.resendContainer}>
          <Text style={styles.timerText}>Didn't receive the code?</Text>
          <TouchableOpacity onPress={handleResendOTP}>
            <Text style={styles.resendText}>Resend OTP</Text>
          </TouchableOpacity>
        </View>

        {/* Confirm Button */}
        <TouchableOpacity
          style={[
            styles.confirmButton,
            isOTPComplete && styles.confirmButtonActive,
            isLoading && styles.confirmButtonLoading,
          ]}
          onPress={handleConfirm}
          disabled={!isOTPComplete || isLoading}
        >
          <Text
            style={[
              styles.confirmButtonText,
              isOTPComplete && styles.confirmButtonTextActive,
            ]}
          >
            {isLoading ? 'Verifying...' : 'Confirm'}
          </Text>
        </TouchableOpacity>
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
    flex: 0.4,
    justifyContent: 'center',
  },
  title: {
    fontSize: FONTS.sizes.title,
    fontWeight: FONTS.weights.bold,
    color: COLORS.textPrimary,
    marginTop: DIMENSIONS.spacing.lg,
    marginBottom: DIMENSIONS.spacing.md,
  },
  subtitle: {
    fontSize: FONTS.sizes.md,
    color: COLORS.textSecondary,
    textAlign: 'center',
    lineHeight: 22,
  },
  otpContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: DIMENSIONS.spacing.lg,
    flex: 0.3,
    alignItems: 'center',
  },
  otpInput: {
    width: 45,
    height: 55,
    borderWidth: 2,
    borderColor: COLORS.textSecondary,
    borderRadius: DIMENSIONS.borderRadius.md,
    backgroundColor: COLORS.input,
    fontSize: FONTS.sizes.xl,
    fontWeight: FONTS.weights.bold,
    color: COLORS.inputText,
  },
  otpInputFilled: {
    borderColor: COLORS.accent,
    backgroundColor: COLORS.input,
  },
  resendContainer: {
    alignItems: 'center',
    flex: 0.2,
    justifyContent: 'center',
  },
  timerText: {
    fontSize: FONTS.sizes.md,
    color: COLORS.textSecondary,
    marginBottom: DIMENSIONS.spacing.sm,
  },
  resendText: {
    fontSize: FONTS.sizes.md,
    color: COLORS.accent,
    fontWeight: FONTS.weights.semiBold,
    textDecorationLine: 'underline',
  },
  confirmButton: {
    width: DIMENSIONS.screenWidth * 0.85,
    height: DIMENSIONS.button.height,
    backgroundColor: COLORS.textSecondary,
    borderRadius: DIMENSIONS.borderRadius.lg,
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
    marginBottom: DIMENSIONS.spacing.xl,
  },
  confirmButtonActive: {
    backgroundColor: COLORS.accent,
  },
  confirmButtonLoading: {
    backgroundColor: COLORS.textSecondary,
  },
  confirmButtonText: {
    fontSize: FONTS.sizes.lg,
    fontWeight: FONTS.weights.semiBold,
    color: COLORS.background,
  },
  confirmButtonTextActive: {
    color: COLORS.background,
  },
});

export default withAuthGuard(OTPScreen);
