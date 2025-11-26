import React from 'react';
import {
  ScrollView,
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
} from 'react-native';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { COLORS, FONTS, DIMENSIONS } from '../constants';
import Logo from '../components/Logo';
import { RootStackParamList } from '../navigation/AppNavigator';

type PaymentSuccessNavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  'PaymentSuccess'
>;
type PaymentSuccessRouteProp = RouteProp<RootStackParamList, 'PaymentSuccess'>;

const PaymentSuccessScreen: React.FC = () => {
  const navigation = useNavigation<PaymentSuccessNavigationProp>();
  const route = useRoute<PaymentSuccessRouteProp>();
  const { tournamentData, paymentMethod } = route.params;

  const handleContinue = () => {
    // Navigate to team entry screen with tournament data
    navigation.navigate('TeamEntry', { tournamentData });
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        bounces={true}
      >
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
            <Text style={styles.congratsTitle}>Payment Successful!</Text>

            {/* Success Message */}
            <Text style={styles.successMessage}>
              Your payment has been processed successfully.
            </Text>

            {/* Tournament Details */}
            <View style={styles.tournamentDetails}>
              <Text style={styles.detailsTitle}>
                Tournament Registration Confirmed
              </Text>
              <Text style={styles.detailsText}>
                Game Mode: {tournamentData.gameMode}
              </Text>
              <Text style={styles.detailsText}>
                Map: {tournamentData.mapName}
              </Text>
              <Text style={styles.detailsText}>
                Date: {tournamentData.date} {tournamentData.time}
              </Text>
              <Text style={styles.detailsText}>
                Amount Paid: {tournamentData.payment} PKR
              </Text>
              <Text style={styles.detailsText}>
                Payment Method: {paymentMethod}
              </Text>
            </View>

            {/* Welcome Message */}
            <Text style={styles.welcomeMessage}>
              You are now registered for the tournament!{'\n'}
              Good luck and may the best player win!
            </Text>
          </View>

          {/* Continue Button */}
          <View style={styles.buttonContainer}>
            <TouchableOpacity
              style={styles.continueButton}
              onPress={handleContinue}
            >
              <Text style={styles.continueText}>Continue to Team Entry</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    paddingBottom: 20,
  },
  content: {
    flex: 1,
    paddingHorizontal: DIMENSIONS.spacing.lg,
    justifyContent: 'space-between',
    minHeight: '100%',
  },
  header: {
    alignItems: 'center',
    paddingTop: DIMENSIONS.spacing.xl,
    flex: 0.2,
    justifyContent: 'center',
  },
  messageContainer: {
    flex: 0.7,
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
  tournamentDetails: {
    backgroundColor: COLORS.surface,
    borderRadius: DIMENSIONS.borderRadius.lg,
    padding: DIMENSIONS.spacing.lg,
    marginBottom: DIMENSIONS.spacing.lg,
    width: '100%',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  detailsTitle: {
    fontSize: FONTS.sizes.md,
    fontWeight: FONTS.weights.semiBold,
    color: COLORS.accent,
    marginBottom: DIMENSIONS.spacing.md,
    textAlign: 'center',
  },
  detailsText: {
    fontSize: FONTS.sizes.sm,
    color: COLORS.textSecondary,
    marginBottom: DIMENSIONS.spacing.xs,
  },
  welcomeMessage: {
    fontSize: FONTS.sizes.md,
    color: COLORS.accent,
    textAlign: 'center',
    lineHeight: 22,
    fontWeight: FONTS.weights.medium,
  },
  buttonContainer: {
    flex: 0.1,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: DIMENSIONS.spacing.lg,
  },
  continueButton: {
    backgroundColor: COLORS.success,
    paddingVertical: DIMENSIONS.spacing.md,
    paddingHorizontal: DIMENSIONS.spacing.lg,
    borderRadius: DIMENSIONS.borderRadius.lg,
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'center',
    shadowColor: COLORS.success,
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 4,
    width: '100%',
  },
  continueText: {
    fontSize: FONTS.sizes.lg,
    fontWeight: FONTS.weights.bold,
    color: COLORS.textPrimary,
  },
});

export default PaymentSuccessScreen;
