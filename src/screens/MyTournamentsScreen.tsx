import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  Image,
  Alert,
  ActivityIndicator,
  RefreshControl,
} from 'react-native';
import { useNavigation, useFocusEffect } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useCallback } from 'react';
import { COLORS, FONTS, DIMENSIONS } from '../constants';
import { RootStackParamList } from '../navigation/AppNavigator';
import { useUserTournaments } from '../hooks/useUserTournaments';
import { UserRegisteredTournament, TournamentStatus, PaymentStatus } from '../types';
import { useUser } from '../contexts/UserContext';
import { getTimeBasedGreeting, getUserDisplayName } from '../utils/greetings';

type MyTournamentsNavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  'MainApp'
>;

const MyTournamentsScreen: React.FC = () => {
  const navigation = useNavigation<MyTournamentsNavigationProp>();
  const { user } = useUser();
  const { tournaments, loading, error, refetch } = useUserTournaments();
  const hasRefreshedRef = useRef(false);
  const lastRefreshRef = useRef(0);

  // Handle refresh parameter from navigation
  useEffect(() => {
    if (!hasRefreshedRef.current && !loading) {
      hasRefreshedRef.current = true;
      refetch();
    }
  }, [refetch, loading]);

  // Refresh data when screen comes into focus
  useFocusEffect(
    useCallback(() => {
      const now = Date.now();
      const timeSinceLastRefresh = now - lastRefreshRef.current;
      
      // Always refresh when coming back from other screens, but throttle to prevent rapid calls
      if (!loading && timeSinceLastRefresh > 1000) {
        lastRefreshRef.current = now;
        refetch();
      }
    }, [refetch, loading])
  );

  const handleProfilePress = () => {
    console.log('Profile pressed');
  };

  const handleCompletePayment = (tournamentData: UserRegisteredTournament) => {
    // Navigate to payment screen with tournament and team data
    navigation.navigate('Payment', { 
      tournamentData: tournamentData.tournament,
      teamData: tournamentData.team,
      registrationData: tournamentData
    });
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  const formatTime = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const getStatusColor = (status: TournamentStatus) => {
    switch (status) {
      case TournamentStatus.REGISTRATION:
        return COLORS.accent;
      case TournamentStatus.IN_PROGRESS:
        return '#FF6B35';
      case TournamentStatus.COMPLETED:
        return '#4CAF50';
      case TournamentStatus.CANCELLED:
        return COLORS.error;
      default:
        return COLORS.textSecondary;
    }
  };

  const getPaymentStatusColor = (status: PaymentStatus) => {
    switch (status) {
      case PaymentStatus.PENDING:
        return '#FF9800';
      case PaymentStatus.VERIFIED:
        return '#4CAF50';
      case PaymentStatus.REJECTED:
        return COLORS.error;
      default:
        return COLORS.textSecondary;
    }
  };

  const getPaymentStatusText = (status: PaymentStatus) => {
    switch (status) {
      case PaymentStatus.PENDING:
        return 'Payment Pending';
      case PaymentStatus.VERIFIED:
        return 'Payment Verified';
      case PaymentStatus.REJECTED:
        return 'Payment Rejected';
      default:
        return 'Unknown';
    }
  };

  const renderLoadingState = () => (
    <View style={styles.loadingContainer}>
      <ActivityIndicator size="large" color={COLORS.primary} />
      <Text style={styles.loadingText}>Loading tournaments...</Text>
    </View>
  );

  const renderErrorState = () => (
    <View style={styles.errorContainer}>
      <Text style={styles.errorText}>Failed to load tournaments</Text>
      <TouchableOpacity style={styles.retryButton} onPress={refetch}>
        <Text style={styles.retryButtonText}>Retry</Text>
      </TouchableOpacity>
    </View>
  );

  const renderEmptyState = () => (
    <View style={styles.emptyContainer}>
      <Text style={styles.emptyIcon}>🏆</Text>
      <Text style={styles.emptyText}>No tournaments registered</Text>
      <Text style={styles.emptySubtext}>
        Join tournaments from the dashboard to see them here
      </Text>
    </View>
  );

  const renderTournamentCard = (tournamentData: UserRegisteredTournament) => {
    const { tournament, team, participatingMembers, paymentStatus, registeredAt } = tournamentData;
    
    return (
      <View key={tournamentData.registrationId} style={styles.tournamentCard}>
        {/* Tournament Header */}
        <View style={styles.tournamentHeader}>
          <View style={styles.tournamentInfo}>
            <Text style={styles.tournamentName}>{tournament.name}</Text>
            <Text style={styles.tournamentMode}>{tournament.gameMode}</Text>
            {tournament.gameMap && (
              <Text style={styles.tournamentMap}>📍 {tournament.gameMap}</Text>
            )}
          </View>
          <View style={styles.statusBadge}>
            <Text style={[styles.statusText, { color: getStatusColor(tournament.status) }]}>
              {tournament.status.replace('_', ' ')}
            </Text>
          </View>
        </View>

        {/* Tournament Details */}
        <View style={styles.tournamentDetails}>
          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>📅 Start Date:</Text>
            <Text style={styles.detailValue}>{formatDate(tournament.startDate)}</Text>
          </View>
          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>⏰ Time:</Text>
            <Text style={styles.detailValue}>{formatTime(tournament.startDate)}</Text>
          </View>
          {tournament.prizePool && (
            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>💰 Prize Pool:</Text>
              <Text style={styles.detailValue}>${tournament.prizePool.toLocaleString()}</Text>
            </View>
          )}
          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>💳 Entry Fee:</Text>
            <Text style={styles.detailValue}>${tournament.entryFee}</Text>
          </View>
        </View>

        {/* Team Information */}
        <View style={styles.teamSection}>
          <Text style={styles.sectionTitle}>Your Team</Text>
          <View style={styles.teamInfo}>
            <Text style={styles.teamName}>{team.name}</Text>
            <Text style={styles.teamMembers}>
              {participatingMembers.length} participating member{participatingMembers.length !== 1 ? 's' : ''}
            </Text>
          </View>
          
          {/* Participating Members */}
          <View style={styles.membersList}>
            {participatingMembers.map((member) => (
              <View key={member.id} style={styles.memberItem}>
                <View style={styles.memberAvatar}>
                  <Text style={styles.memberAvatarText}>
                    {member.gameUsername.charAt(0).toUpperCase()}
                  </Text>
                </View>
                <Text style={styles.memberName}>{member.gameUsername}</Text>
                {member.isLeader && (
                  <Text style={styles.leaderBadge}>Leader</Text>
                )}
              </View>
            ))}
          </View>
        </View>

        {/* Payment Status */}
        <View style={styles.paymentSection}>
          <View style={styles.paymentStatus}>
            <Text style={styles.paymentLabel}>Payment Status:</Text>
            <Text style={[styles.paymentStatusText, { color: getPaymentStatusColor(paymentStatus) }]}>
              {getPaymentStatusText(paymentStatus)}
            </Text>
          </View>
          <Text style={styles.registeredDate}>
            Registered: {formatDate(registeredAt)}
          </Text>
          
          {/* Complete Payment Button for Pending Payments */}
          {paymentStatus === 'PENDING' && (
            <TouchableOpacity 
              style={styles.completePaymentButton}
              onPress={() => handleCompletePayment(tournamentData)}
            >
              <Text style={styles.completePaymentButtonText}>
                💳 Complete Payment
              </Text>
            </TouchableOpacity>
          )}
        </View>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
        refreshControl={<RefreshControl refreshing={loading} onRefresh={refetch} />}
      >
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity
            style={styles.profileSection}
            onPress={handleProfilePress}
            activeOpacity={0.7}
          >
            <View style={styles.profileImageContainer}>
              <Image
                source={require('../assets/logo.png')}
                style={styles.profileImage}
                resizeMode="contain"
              />
            </View>
            <View style={styles.profileInfo}>
              <Text style={styles.greeting}>{getTimeBasedGreeting()}</Text>
              <Text style={styles.username}>{getUserDisplayName(user)}</Text>
            </View>
          </TouchableOpacity>
        </View>

        {/* Tournaments Section */}
        <View style={styles.tournamentsContainer}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>My Tournaments</Text>
            <Text style={styles.tournamentCount}>
              {tournaments.length} tournament{tournaments.length !== 1 ? 's' : ''}
            </Text>
          </View>

          {loading && renderLoadingState()}
          {error && renderErrorState()}
          {!loading && !error && tournaments.length === 0 && renderEmptyState()}
          {!loading && !error && tournaments.length > 0 && (
            <>
              {tournaments.map((tournament) => renderTournamentCard(tournament))}
            </>
          )}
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
    paddingBottom: 120,
  },

  // Header Styles
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: DIMENSIONS.spacing.lg,
    paddingTop: DIMENSIONS.spacing.lg,
    paddingBottom: DIMENSIONS.spacing.lg,
  },
  profileSection: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  profileImageContainer: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: COLORS.surface,
    padding: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  profileImage: {
    width: 50,
    height: 50,
    borderRadius: 25,
  },
  profileInfo: {
    marginLeft: DIMENSIONS.spacing.md,
  },
  greeting: {
    fontSize: FONTS.sizes.sm,
    color: COLORS.textSecondary,
    marginBottom: 2,
  },
  username: {
    fontSize: FONTS.sizes.lg,
    fontWeight: FONTS.weights.bold,
    color: COLORS.textPrimary,
  },

  // Tournaments Section
  tournamentsContainer: {
    paddingHorizontal: DIMENSIONS.spacing.lg,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: DIMENSIONS.spacing.lg,
  },
  sectionTitle: {
    fontSize: FONTS.sizes.xl,
    fontWeight: FONTS.weights.bold,
    color: COLORS.textPrimary,
  },
  tournamentCount: {
    fontSize: FONTS.sizes.sm,
    color: COLORS.textSecondary,
  },

  // Tournament Card Styles
  tournamentCard: {
    backgroundColor: COLORS.surface,
    borderRadius: DIMENSIONS.borderRadius.lg,
    padding: DIMENSIONS.spacing.lg,
    marginBottom: DIMENSIONS.spacing.md,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  tournamentHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: DIMENSIONS.spacing.md,
  },
  tournamentInfo: {
    flex: 1,
  },
  tournamentName: {
    fontSize: FONTS.sizes.lg,
    fontWeight: FONTS.weights.bold,
    color: COLORS.textPrimary,
    marginBottom: 4,
  },
  tournamentMode: {
    fontSize: FONTS.sizes.sm,
    color: COLORS.accent,
    fontWeight: FONTS.weights.medium,
    marginBottom: 2,
  },
  tournamentMap: {
    fontSize: FONTS.sizes.sm,
    color: COLORS.textSecondary,
  },
  statusBadge: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    paddingHorizontal: DIMENSIONS.spacing.sm,
    paddingVertical: DIMENSIONS.spacing.xs,
    borderRadius: DIMENSIONS.borderRadius.sm,
  },
  statusText: {
    fontSize: FONTS.sizes.xs,
    fontWeight: FONTS.weights.bold,
    textTransform: 'uppercase',
  },

  // Tournament Details
  tournamentDetails: {
    marginBottom: DIMENSIONS.spacing.md,
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: DIMENSIONS.spacing.xs,
  },
  detailLabel: {
    fontSize: FONTS.sizes.sm,
    color: COLORS.textSecondary,
  },
  detailValue: {
    fontSize: FONTS.sizes.sm,
    fontWeight: FONTS.weights.medium,
    color: COLORS.textPrimary,
  },

  // Team Section
  teamSection: {
    marginBottom: DIMENSIONS.spacing.md,
    paddingTop: DIMENSIONS.spacing.md,
    borderTopWidth: 1,
    borderTopColor: 'rgba(255, 255, 255, 0.1)',
  },
  teamInfo: {
    marginBottom: DIMENSIONS.spacing.sm,
  },
  teamName: {
    fontSize: FONTS.sizes.md,
    fontWeight: FONTS.weights.bold,
    color: COLORS.textPrimary,
    marginBottom: 2,
  },
  teamMembers: {
    fontSize: FONTS.sizes.sm,
    color: COLORS.textSecondary,
  },
  membersList: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: DIMENSIONS.spacing.sm,
  },
  memberItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: DIMENSIONS.borderRadius.sm,
    padding: DIMENSIONS.spacing.sm,
    marginRight: DIMENSIONS.spacing.sm,
    marginBottom: DIMENSIONS.spacing.sm,
  },
  memberAvatar: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: COLORS.accent,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: DIMENSIONS.spacing.xs,
  },
  memberAvatarText: {
    fontSize: FONTS.sizes.xs,
    fontWeight: FONTS.weights.bold,
    color: COLORS.background,
  },
  memberName: {
    fontSize: FONTS.sizes.xs,
    fontWeight: FONTS.weights.medium,
    color: COLORS.textPrimary,
    marginRight: DIMENSIONS.spacing.xs,
  },
  leaderBadge: {
    fontSize: FONTS.sizes.xs,
    color: COLORS.accent,
    fontWeight: FONTS.weights.bold,
  },

  // Payment Section
  paymentSection: {
    paddingTop: DIMENSIONS.spacing.md,
    borderTopWidth: 1,
    borderTopColor: 'rgba(255, 255, 255, 0.1)',
  },
  paymentStatus: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: DIMENSIONS.spacing.xs,
  },
  paymentLabel: {
    fontSize: FONTS.sizes.sm,
    color: COLORS.textSecondary,
  },
  paymentStatusText: {
    fontSize: FONTS.sizes.sm,
    fontWeight: FONTS.weights.bold,
  },
  registeredDate: {
    fontSize: FONTS.sizes.xs,
    color: COLORS.textSecondary,
  },

  // Loading, Error, and Empty States
  loadingContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: DIMENSIONS.spacing.xl,
  },
  loadingText: {
    fontSize: FONTS.sizes.md,
    color: COLORS.textSecondary,
    marginTop: DIMENSIONS.spacing.md,
  },
  errorContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: DIMENSIONS.spacing.xl,
  },
  errorText: {
    fontSize: FONTS.sizes.md,
    color: COLORS.error,
    marginBottom: DIMENSIONS.spacing.md,
    textAlign: 'center',
  },
  retryButton: {
    backgroundColor: COLORS.primary,
    paddingHorizontal: DIMENSIONS.spacing.lg,
    paddingVertical: DIMENSIONS.spacing.md,
    borderRadius: DIMENSIONS.borderRadius.lg,
  },
  retryButtonText: {
    fontSize: FONTS.sizes.md,
    fontWeight: FONTS.weights.medium,
    color: COLORS.textPrimary,
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: DIMENSIONS.spacing.xl,
  },
  emptyIcon: {
    fontSize: 48,
    marginBottom: DIMENSIONS.spacing.md,
  },
  emptyText: {
    fontSize: FONTS.sizes.lg,
    fontWeight: FONTS.weights.bold,
    color: COLORS.textPrimary,
    marginBottom: DIMENSIONS.spacing.sm,
    textAlign: 'center',
  },
  emptySubtext: {
    fontSize: FONTS.sizes.md,
    color: COLORS.textSecondary,
    textAlign: 'center',
  },
  completePaymentButton: {
    backgroundColor: COLORS.accent,
    paddingVertical: DIMENSIONS.spacing.sm,
    paddingHorizontal: DIMENSIONS.spacing.md,
    borderRadius: DIMENSIONS.borderRadius.md,
    marginTop: DIMENSIONS.spacing.md,
    alignItems: 'center',
    shadowColor: COLORS.accent,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 3,
  },
  completePaymentButtonText: {
    fontSize: FONTS.sizes.sm,
    fontWeight: FONTS.weights.bold,
    color: COLORS.background,
  },
});

export default MyTournamentsScreen;
