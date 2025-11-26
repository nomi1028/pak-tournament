import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  Image,
} from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RouteProp } from '@react-navigation/native';
import { COLORS, FONTS, DIMENSIONS } from '../constants';
import { RootStackParamList } from '../navigation/AppNavigator';

type TournamentSuccessNavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  'TournamentSuccess'
>;

type TournamentSuccessRouteProp = RouteProp<
  RootStackParamList,
  'TournamentSuccess'
>;

const TournamentSuccessScreen: React.FC = () => {
  const navigation = useNavigation<TournamentSuccessNavigationProp>();
  const route = useRoute<TournamentSuccessRouteProp>();
  const { tournamentData } = route.params;

  const handleContinue = () => {
    navigation.navigate('MainApp');
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        {/* Success Icon */}
        <View style={styles.iconContainer}>
          <Text style={styles.successIcon}>🎉</Text>
        </View>

        {/* Success Message */}
        <View style={styles.messageContainer}>
          <Text style={styles.title}>Tournament Registration Successful!</Text>
          <Text style={styles.subtitle}>
            You have successfully registered for the tournament
          </Text>
        </View>

        {/* Tournament Details Card */}
        <View style={styles.detailsCard}>
          <View style={styles.cardHeader}>
            <Text style={styles.cardTitle}>Tournament Details</Text>
          </View>

          <View style={styles.detailsContent}>
            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>Team Name:</Text>
              <Text style={styles.detailValue}>{tournamentData.teamName}</Text>
            </View>

            {tournamentData.teamTag && (
              <View style={styles.detailRow}>
                <Text style={styles.detailLabel}>Team Tag:</Text>
                <Text style={styles.detailValue}>{tournamentData.teamTag}</Text>
              </View>
            )}

            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>Game Mode:</Text>
              <Text style={styles.detailValue}>{tournamentData.gameMode}</Text>
            </View>

            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>Map:</Text>
              <Text style={styles.detailValue}>
                {tournamentData.mapName || 'Arena Mode'}
              </Text>
            </View>

            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>Date:</Text>
              <Text style={styles.detailValue}>{tournamentData.date}</Text>
            </View>

            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>Time:</Text>
              <Text style={styles.detailValue}>{tournamentData.time}</Text>
            </View>

            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>Entry Fee:</Text>
              <Text style={styles.detailValue}>
                {tournamentData.payment} PKR
              </Text>
            </View>

            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>Team Size:</Text>
              <Text style={styles.detailValue}>
                {tournamentData.players} players
              </Text>
            </View>
          </View>

          {/* Players Section */}
          {tournamentData.teamMembers &&
            Array.isArray(tournamentData.teamMembers) && (
              <View style={styles.playersSection}>
                <Text style={styles.playersSectionTitle}>Team Members</Text>
                {tournamentData.teamMembers.map(
                  (player: any, index: number) => (
                    <View key={index} style={styles.playerRow}>
                      <Text style={styles.playerIndex}>
                        Player {index + 1}:
                      </Text>
                      <View style={styles.playerDetails}>
                        <Text style={styles.playerName}>{player.name}</Text>
                        <Text style={styles.playerGameId}>
                          ID: {player.gameId}
                        </Text>
                      </View>
                    </View>
                  ),
                )}
              </View>
            )}
        </View>

        {/* Additional Info */}
        <View style={styles.infoContainer}>
          <Text style={styles.infoText}>
            You will receive a confirmation email shortly with further
            instructions.
          </Text>
          <Text style={styles.infoText}>Good luck in the tournament!</Text>
        </View>

        {/* Continue Button */}
        <TouchableOpacity
          style={styles.continueButton}
          onPress={handleContinue}
          activeOpacity={0.8}
        >
          <Text style={styles.continueButtonText}>Continue to Dashboard</Text>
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
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: DIMENSIONS.spacing.lg,
  },
  iconContainer: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: COLORS.success,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: DIMENSIONS.spacing.xl,
    shadowColor: COLORS.success,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },
  successIcon: {
    fontSize: 60,
  },
  messageContainer: {
    alignItems: 'center',
    marginBottom: DIMENSIONS.spacing.xl,
  },
  title: {
    fontSize: FONTS.sizes.xl,
    fontWeight: FONTS.weights.bold,
    color: COLORS.textPrimary,
    textAlign: 'center',
    marginBottom: DIMENSIONS.spacing.sm,
  },
  subtitle: {
    fontSize: FONTS.sizes.md,
    color: COLORS.textSecondary,
    textAlign: 'center',
    lineHeight: 24,
  },
  detailsCard: {
    backgroundColor: COLORS.surface,
    borderRadius: DIMENSIONS.borderRadius.lg,
    padding: DIMENSIONS.spacing.lg,
    marginBottom: DIMENSIONS.spacing.xl,
    width: '100%',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  cardHeader: {
    borderBottomWidth: 1,
    borderBottomColor: COLORS.textSecondary,
    paddingBottom: DIMENSIONS.spacing.md,
    marginBottom: DIMENSIONS.spacing.md,
  },
  cardTitle: {
    fontSize: FONTS.sizes.lg,
    fontWeight: FONTS.weights.bold,
    color: COLORS.textPrimary,
    textAlign: 'center',
  },
  detailsContent: {
    gap: DIMENSIONS.spacing.md,
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  detailLabel: {
    fontSize: FONTS.sizes.md,
    color: COLORS.textSecondary,
    fontWeight: FONTS.weights.medium,
  },
  detailValue: {
    fontSize: FONTS.sizes.md,
    color: COLORS.textPrimary,
    fontWeight: FONTS.weights.semiBold,
  },
  infoContainer: {
    alignItems: 'center',
    marginBottom: DIMENSIONS.spacing.xl,
  },
  infoText: {
    fontSize: FONTS.sizes.sm,
    color: COLORS.textSecondary,
    textAlign: 'center',
    lineHeight: 20,
    marginBottom: DIMENSIONS.spacing.sm,
  },
  continueButton: {
    backgroundColor: COLORS.success,
    paddingVertical: DIMENSIONS.spacing.md,
    paddingHorizontal: DIMENSIONS.spacing.lg,
    borderRadius: DIMENSIONS.borderRadius.lg,
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'center',
    width: '100%',
    shadowColor: COLORS.success,
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 4,
  },
  continueButtonText: {
    fontSize: FONTS.sizes.lg,
    fontWeight: FONTS.weights.bold,
    color: COLORS.textPrimary,
  },
  playersSection: {
    marginTop: DIMENSIONS.spacing.md,
    paddingTop: DIMENSIONS.spacing.md,
    borderTopWidth: 1,
    borderTopColor: COLORS.textSecondary,
  },
  playersSectionTitle: {
    fontSize: FONTS.sizes.md,
    fontWeight: FONTS.weights.bold,
    color: COLORS.textPrimary,
    marginBottom: DIMENSIONS.spacing.sm,
  },
  playerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: DIMENSIONS.spacing.sm,
  },
  playerIndex: {
    fontSize: FONTS.sizes.md,
    color: COLORS.textSecondary,
    fontWeight: FONTS.weights.medium,
    marginRight: DIMENSIONS.spacing.sm,
  },
  playerDetails: {
    flex: 1,
  },
  playerName: {
    fontSize: FONTS.sizes.md,
    color: COLORS.textPrimary,
    fontWeight: FONTS.weights.semiBold,
  },
  playerGameId: {
    fontSize: FONTS.sizes.sm,
    color: COLORS.textSecondary,
    marginTop: DIMENSIONS.spacing.xs,
  },
});

export default TournamentSuccessScreen;
