import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { COLORS, FONTS, DIMENSIONS } from '../constants';
import Logo from '../components/Logo';
import { RootStackParamList } from '../navigation/AppNavigator';

type PaymentScreenNavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  'Payment'
>;
type PaymentScreenRouteProp = RouteProp<RootStackParamList, 'Payment'>;

const PaymentScreen: React.FC = () => {
  const navigation = useNavigation<PaymentScreenNavigationProp>();
  const route = useRoute<PaymentScreenRouteProp>();
  const { tournamentData, teamData, registrationData } = route.params;
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState<
    string | null
  >(null);
  const [isProcessing, setIsProcessing] = useState(false);

  // Check if this is a payment completion for existing registration
  const isExistingRegistration = !!registrationData;

  const handlePaymentMethodSelect = (method: string) => {
    setSelectedPaymentMethod(method);
  };

  const handlePayment = async () => {
    if (!selectedPaymentMethod) {
      Alert.alert('Error', 'Please select a payment method');
      return;
    }

    setIsProcessing(true);

    // Simulate payment processing
    setTimeout(() => {
      setIsProcessing(false);
      
      if (isExistingRegistration) {
        // For existing registrations, go back to tournaments or show success
        Alert.alert(
          'Payment Successful!', 
          'Your payment has been processed successfully.',
          [
            {
              text: 'OK',
              onPress: () => navigation.navigate('MainApp', { screen: 'MyTournaments' })
            }
          ]
        );
      } else {
        // For new registrations, continue to team members
        navigation.navigate('TeamMembers', {
          tournamentData,
        });
      }
    }, 3000);
  };

  const paymentMethods = [
    {
      id: 'jazzcash',
      name: 'JazzCash',
      icon: '📱',
      description: 'Pay with JazzCash wallet',
    },
    {
      id: 'easypaisa',
      name: 'EasyPaisa',
      icon: '💳',
      description: 'Pay with EasyPaisa account',
    },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        {/* Header */}
        <View style={styles.header}>
          <Logo size={60} showText={false} />
          <Text style={styles.title}>
            {isExistingRegistration ? 'Complete Payment' : 'Payment'}
          </Text>
        </View>

        {/* Tournament Info */}
        <View style={styles.tournamentInfo}>
          <Text style={styles.tournamentTitle}>
            {isExistingRegistration ? 'Tournament Registration' : 'Tournament Details'}
          </Text>
          <View style={styles.infoCard}>
            <Text style={styles.infoText}>
              Game Mode: {tournamentData.gameMode}
            </Text>
            <Text style={styles.infoText}>Map: {tournamentData.mapName}</Text>
            <Text style={styles.infoText}>
              Date: {tournamentData.date} {tournamentData.time}
            </Text>
            <Text style={styles.infoText}>
              Players: {tournamentData.players}
            </Text>
            {isExistingRegistration && teamData && (
              <Text style={styles.infoText}>
                Team: {teamData.name}
              </Text>
            )}
            <Text style={styles.totalAmount}>
              Total Amount: {tournamentData.payment} PKR
            </Text>
          </View>
        </View>

        {/* Payment Methods */}
        <View style={styles.paymentMethods}>
          <Text style={styles.paymentTitle}>Select Payment Method</Text>
          {paymentMethods.map(method => (
            <TouchableOpacity
              key={method.id}
              style={[
                styles.paymentMethod,
                selectedPaymentMethod === method.id &&
                  styles.paymentMethodSelected,
              ]}
              onPress={() => handlePaymentMethodSelect(method.id)}
            >
              <View style={styles.paymentMethodContent}>
                <Text style={styles.paymentIcon}>{method.icon}</Text>
                <View style={styles.paymentMethodInfo}>
                  <Text style={styles.paymentMethodName}>{method.name}</Text>
                  <Text style={styles.paymentMethodDescription}>
                    {method.description}
                  </Text>
                </View>
                <View
                  style={[
                    styles.radioButton,
                    selectedPaymentMethod === method.id &&
                      styles.radioButtonSelected,
                  ]}
                >
                  {selectedPaymentMethod === method.id && (
                    <View style={styles.radioButtonInner} />
                  )}
                </View>
              </View>
            </TouchableOpacity>
          ))}
        </View>

        {/* Payment Button */}
        <TouchableOpacity
          style={[
            styles.paymentButton,
            !selectedPaymentMethod && styles.paymentButtonDisabled,
            isProcessing && styles.paymentButtonProcessing,
          ]}
          onPress={handlePayment}
          disabled={!selectedPaymentMethod || isProcessing}
        >
          <Text
            style={[
              styles.paymentButtonText,
              !selectedPaymentMethod && styles.paymentButtonTextDisabled,
            ]}
          >
            {isProcessing
              ? 'Processing Payment...'
              : `Pay ${tournamentData.payment} PKR`}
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
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: DIMENSIONS.spacing.lg,
    paddingBottom: DIMENSIONS.spacing.md,
  },
  title: {
    fontSize: FONTS.sizes.title,
    fontWeight: FONTS.weights.bold,
    color: COLORS.textPrimary,
  },
  tournamentInfo: {
    marginBottom: DIMENSIONS.spacing.xl,
  },
  tournamentTitle: {
    fontSize: FONTS.sizes.lg,
    fontWeight: FONTS.weights.semiBold,
    color: COLORS.textPrimary,
    marginBottom: DIMENSIONS.spacing.md,
  },
  infoCard: {
    backgroundColor: COLORS.surface,
    borderRadius: DIMENSIONS.borderRadius.lg,
    padding: DIMENSIONS.spacing.lg,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  infoText: {
    fontSize: FONTS.sizes.md,
    color: COLORS.textSecondary,
    marginBottom: DIMENSIONS.spacing.sm,
  },
  totalAmount: {
    fontSize: FONTS.sizes.lg,
    fontWeight: FONTS.weights.bold,
    color: COLORS.accent,
    marginTop: DIMENSIONS.spacing.sm,
  },
  paymentMethods: {
    flex: 1,
  },
  paymentTitle: {
    fontSize: FONTS.sizes.lg,
    fontWeight: FONTS.weights.semiBold,
    color: COLORS.textPrimary,
    marginBottom: DIMENSIONS.spacing.lg,
  },
  paymentMethod: {
    backgroundColor: COLORS.surface,
    borderRadius: DIMENSIONS.borderRadius.lg,
    padding: DIMENSIONS.spacing.lg,
    marginBottom: DIMENSIONS.spacing.md,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  paymentMethodSelected: {
    borderColor: COLORS.accent,
  },
  paymentMethodContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  paymentIcon: {
    fontSize: 30,
    marginRight: DIMENSIONS.spacing.md,
  },
  paymentMethodInfo: {
    flex: 1,
  },
  paymentMethodName: {
    fontSize: FONTS.sizes.lg,
    fontWeight: FONTS.weights.semiBold,
    color: COLORS.textPrimary,
    marginBottom: DIMENSIONS.spacing.xs,
  },
  paymentMethodDescription: {
    fontSize: FONTS.sizes.sm,
    color: COLORS.textSecondary,
  },
  radioButton: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: COLORS.textSecondary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  radioButtonSelected: {
    borderColor: COLORS.accent,
  },
  radioButtonInner: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: COLORS.accent,
  },
  paymentButton: {
    backgroundColor: COLORS.success,
    paddingVertical: DIMENSIONS.spacing.md,
    paddingHorizontal: DIMENSIONS.spacing.lg,
    borderRadius: DIMENSIONS.borderRadius.lg,
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: DIMENSIONS.spacing.xl,
    shadowColor: COLORS.success,
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 4,
  },
  paymentButtonDisabled: {
    backgroundColor: COLORS.textSecondary,
  },
  paymentButtonProcessing: {
    backgroundColor: COLORS.textSecondary,
  },
  paymentButtonText: {
    fontSize: FONTS.sizes.lg,
    fontWeight: FONTS.weights.bold,
    color: COLORS.textPrimary,
  },
  paymentButtonTextDisabled: {
    color: COLORS.textPrimary,
  },
});

export default PaymentScreen;
