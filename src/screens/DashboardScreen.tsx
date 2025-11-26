import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  Image,
  ImageBackground,
  ActivityIndicator,
  RefreshControl,
  Alert,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { COLORS, FONTS, DIMENSIONS } from '../constants';
import { RootStackParamList } from '../navigation/AppNavigator';
import { useTournaments } from '../hooks/useTournaments';
import { useUserTournaments } from '../hooks/useUserTournaments';
import { Tournament, GameMode } from '../types';
import { useUser } from '../contexts/UserContext';
import { getTimeBasedGreeting, getUserDisplayName } from '../utils/greetings';

type DashboardNavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  'MainApp'
>;

const DashboardScreen: React.FC = () => {
  const navigation = useNavigation<DashboardNavigationProp>();
  const { user } = useUser();
  const { tournaments, loading, error, refetch } = useTournaments();
  const { tournaments: userTournaments, loading: userTournamentsLoading, refetch: refetchUserTournaments } = useUserTournaments();

  const handleJoinTournament = (tournament: Tournament) => {
    navigation.navigate('TeamSelection', { tournamentData: tournament });
  };

  const handleCompletePayment = (tournamentData: any) => {
    // Navigate to payment screen with tournament and team data
    navigation.navigate('Payment', { 
      tournamentData: tournamentData.tournament,
      teamData: tournamentData.team,
      registrationData: tournamentData
    });
  };

  // Filter out tournaments that user has already registered for
  const getAvailableTournaments = () => {
    const registeredTournamentIds = userTournaments.map(ut => ut.tournament.id);
    return tournaments.filter(tournament => !registeredTournamentIds.includes(tournament.id));
  };

  const handleProfilePress = () => {
    console.log('Profile pressed');
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-GB', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
    });
  };

  const formatTime = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    });
  };

  const getGameModeText = (gameMode: string) => {
    switch (gameMode?.toUpperCase()) {
      case 'PUBG_MOBILE':
        return 'Mobile';
      case 'PUBG_PC':
        return 'PC';
      case 'PUBG_LITE':
        return 'Lite';
      case 'TDM':
        return 'TDM';
      case 'CLASSIC':
        return 'Classic';
      default:
        return gameMode || 'Classic';
    }
  };

  const getBorderColor = (gameMode: string) => {
    switch (gameMode?.toUpperCase()) {
      case 'PUBG_MOBILE':
        return '#FF0000'; // Red
      case 'PUBG_PC':
        return '#0000FF'; // Blue
      case 'PUBG_LITE':
        return '#FFD700'; // Gold
      case 'TDM':
        return '#FF6B35'; // Orange
      case 'CLASSIC':
        return '#32CD32'; // Green
      default:
        return '#8A2BE2'; // Purple
    }
  };

  const renderTournamentCard = (tournament: Tournament) => {
    const borderColor = getBorderColor(tournament.gameMode);
    const gameModeText = getGameModeText(tournament.gameMode);
    const mapName = tournament.gameMap || 'Arena Mode';
    const date = formatDate(tournament.startDate);
    const time = formatTime(tournament.startDate);
    const entryFee = tournament.entryFee;
    const maxTeams = tournament.maxTeams;
    const prizePool = tournament.prizePool || 0;

    return (
      <TouchableOpacity
        key={tournament.id}
        style={[styles.tournamentCard, { borderLeftColor: borderColor }]}
        onPress={() => handleJoinTournament(tournament)}
        activeOpacity={0.8}
      >
        <View style={styles.cardHeader}>
          <View style={[styles.gameModeTag, { backgroundColor: borderColor }]}>
            <Text
              style={[
                styles.gameModeText,
                {
                  color: COLORS.textPrimary,
                },
              ]}
            >
              {gameModeText}
            </Text>
          </View>
          <View style={styles.playersInfo}>
            <Text style={styles.playersIcon}>👥</Text>
            <Text style={styles.playersText}>{maxTeams}</Text>
          </View>
        </View>

        <View style={styles.cardBody}>
          <View style={styles.tournamentInfo}>
            <Text style={styles.tournamentName}>{tournament.name}</Text>
            <Text style={styles.dateTime}>
              {date} • {time}
            </Text>
            <Text style={styles.mapText}>{mapName}</Text>
            
            {/* Prize Pool Section */}
            {prizePool > 0 && (
              <View style={styles.prizeSection}>
                <View style={styles.prizeIcon}>
                  <Text style={styles.prizeEmoji}>🏆</Text>
                </View>
                <View style={styles.prizeInfo}>
                  <Text style={styles.prizeLabel}>Prize Pool</Text>
                  <Text style={styles.prizeAmount}>{prizePool.toLocaleString()} PKR</Text>
                </View>
              </View>
            )}
          </View>
          
          <View style={styles.entrySection}>
            <Text style={styles.entryLabel}>Entry Fee</Text>
            <Text style={styles.entryAmount}>{entryFee} PKR</Text>
          </View>
        </View>
      </TouchableOpacity>
    );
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
      <Text style={styles.emptyText}>No upcoming tournaments available</Text>
      <TouchableOpacity style={styles.refreshButton} onPress={refetch}>
        <Text style={styles.refreshButtonText}>Refresh</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
        refreshControl={
          <RefreshControl refreshing={loading} onRefresh={refetch} />
        }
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

        {/* Tournament Status Banner */}
        {/* <View style={styles.bannerContainer}>
          <View style={styles.banner}>
            <View style={styles.bannerIconContainer}>
              <Text style={styles.bannerIcon}>⚡</Text>
            </View>
            <View style={styles.bannerContent}>
              <Text style={styles.bannerTitle}>Live Tournament</Text>
              <Text style={styles.bannerText}>
                PUBG Tournament starts July 27, 2025
              </Text>
            </View>
          </View>
        </View> */}

        {/* Join Tournament Section */}
        <View style={styles.joinSection}>
          <ImageBackground
            source={require('../assets/banner1.png')}
            style={styles.joinCard}
            imageStyle={styles.joinCardImage}
          >
            <View style={styles.joinCardOverlay}>
              <View style={styles.joinHeader}>
                <Text style={styles.joinHeaderText}>Join Tournaments</Text>
                <Text style={styles.joinSubtext}>Compete for amazing prizes</Text>
              </View>

              <View style={styles.joinFeatures}>
                <View style={styles.featureItem}>
                  <Text style={styles.featureIcon}>⚡</Text>
                  <Text style={styles.featureText}>Quick Registration</Text>
                </View>
                <View style={styles.featureItem}>
                  <Text style={styles.featureIcon}>🏆</Text>
                  <Text style={styles.featureText}>Big Prizes</Text>
                </View>
                <View style={styles.featureItem}>
                  <Text style={styles.featureIcon}>👥</Text>
                  <Text style={styles.featureText}>Team Play</Text>
                </View>
              </View>
            </View>
          </ImageBackground>
        </View>

        {/* My Registered Tournaments Section */}
        {userTournaments.length > 0 && (
          <View style={styles.myTournamentsContainer}>
            <View style={styles.myTournamentsHeader}>
              <View style={styles.myTournamentsTitleSection}>
                <Text style={styles.myTournamentsTitle}>My Registered Tournaments</Text>
                <Text style={styles.myTournamentsSubtitle}>
                  {userTournaments.length} tournament{userTournaments.length !== 1 ? 's' : ''} registered
                </Text>
              </View>
              <TouchableOpacity
                style={styles.viewAllButton}
                onPress={() => navigation.navigate('MainApp', { screen: 'MyTournaments' })}
              >
                <Text style={styles.viewAllButtonText}>View All</Text>
                <Text style={styles.viewAllButtonIcon}>→</Text>
              </TouchableOpacity>
            </View>
            
            <ScrollView 
              horizontal 
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.horizontalScrollContent}
            >
              {userTournaments.slice(0, 3).map((tournamentData) => (
                <View key={tournamentData.registrationId} style={styles.myTournamentCard}>
                  <View style={styles.myTournamentCardHeader}>
                    <Text style={styles.myTournamentName} numberOfLines={2}>
                      {tournamentData.tournament.name}
                    </Text>
                    <View style={styles.myTournamentStatusBadge}>
                      <Text style={styles.myTournamentStatusText}>
                        {tournamentData.paymentStatus === 'VERIFIED' ? '✅ Verified' : '⏳ Pending'}
                      </Text>
                    </View>
                  </View>
                  
                  <View style={styles.myTournamentCardBody}>
                    <View style={styles.myTournamentTeamInfo}>
                      <Text style={styles.myTournamentTeamLabel}>Team:</Text>
                      <Text style={styles.myTournamentTeamName}>{tournamentData.team.name}</Text>
                    </View>
                    
                    <View style={styles.myTournamentDateTime}>
                      <Text style={styles.myTournamentDate}>
                        📅 {formatDate(tournamentData.tournament.startDate)}
                      </Text>
                      <Text style={styles.myTournamentTime}>
                        ⏰ {formatTime(tournamentData.tournament.startDate)}
                      </Text>
                    </View>
                    
                    {tournamentData.tournament.prizePool && (
                      <View style={styles.myTournamentPrize}>
                        <Text style={styles.myTournamentPrizeText}>
                          💰 ${tournamentData.tournament.prizePool.toLocaleString()}
                        </Text>
                      </View>
                    )}
                    
                    {tournamentData.paymentStatus === 'PENDING' && (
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
              ))}
            </ScrollView>
          </View>
        )}

        {/* Tournament Cards Section */}
        <View style={styles.tournamentsContainer}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Available Tournaments</Text>
            <Text style={styles.sectionSubtitle}>Choose your battle</Text>
          </View>

          {loading && renderLoadingState()}
          {error && renderErrorState()}
          {!loading && !error && getAvailableTournaments().length === 0 && renderEmptyState()}
          {!loading && !error && getAvailableTournaments().length > 0 && (
            <>
              {getAvailableTournaments().map((tournament) => renderTournamentCard(tournament))}
              
              {/* Load More Button */}
            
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
    paddingBottom: 120, // Extra space for tab bar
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
  searchIcon: {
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
  searchIconText: {
    fontSize: 20,
  },

  // Banner Styles
  bannerContainer: {
    paddingHorizontal: DIMENSIONS.spacing.lg,
    marginBottom: DIMENSIONS.spacing.lg,
  },
  banner: {
    minHeight: 70,
    borderRadius: DIMENSIONS.borderRadius.lg,
    backgroundColor: '#FFD700',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: DIMENSIONS.spacing.lg,
    paddingVertical: DIMENSIONS.spacing.md,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.15,
    shadowRadius: 6,
    elevation: 4,
  },
  bannerIconContainer: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(0, 0, 0, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: DIMENSIONS.spacing.md,
  },
  bannerIcon: {
    fontSize: 20,
    color: COLORS.background,
  },
  bannerContent: {
    flex: 1,
  },
  bannerTitle: {
    fontSize: FONTS.sizes.md,
    fontWeight: FONTS.weights.bold,
    color: COLORS.background,
    marginBottom: 2,
  },
  bannerText: {
    fontSize: FONTS.sizes.sm,
    color: COLORS.background,
    opacity: 0.9,
  },

  // Join Section Styles
  joinSection: {
    paddingHorizontal: DIMENSIONS.spacing.lg,
    marginBottom: DIMENSIONS.spacing.xl,
  },
  joinCard: {
    height: 240,
    borderRadius: DIMENSIONS.borderRadius.lg,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 6,
  },
  joinCardImage: {
    borderRadius: DIMENSIONS.borderRadius.lg,
  },
  joinCardOverlay: {
    backgroundColor: 'rgba(0, 0, 0, 0.75)',
    width: '100%',
    height: '100%',
    justifyContent: 'space-between',
    padding: DIMENSIONS.spacing.lg,
  },
  joinHeader: {
    alignItems: 'center',
    marginBottom: DIMENSIONS.spacing.sm,
  },
  joinHeaderText: {
    fontSize: FONTS.sizes.lg,
    fontWeight: FONTS.weights.bold,
    color: COLORS.textPrimary,
  },
  joinSubtext: {
    fontSize: FONTS.sizes.sm,
    color: COLORS.textSecondary,
  },
  joinFeatures: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    marginVertical: DIMENSIONS.spacing.md,
  },
  featureItem: {
    alignItems: 'center',
    flex: 1,
  },
  featureIcon: {
    fontSize: 24,
    marginBottom: DIMENSIONS.spacing.xs,
  },
  featureText: {
    fontSize: FONTS.sizes.xs,
    color: COLORS.textSecondary,
    textAlign: 'center',
  },
  joinButton: {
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
  },
  joinButtonText: {
    fontSize: FONTS.sizes.lg,
    fontWeight: FONTS.weights.bold,
    color: COLORS.textPrimary,
    marginRight: DIMENSIONS.spacing.sm,
  },
  joinButtonIcon: {
    fontSize: 18,
  },

  // Tournament Cards Styles
  tournamentsContainer: {
    paddingHorizontal: DIMENSIONS.spacing.lg,
  },
  sectionHeader: {
    marginBottom: DIMENSIONS.spacing.lg,
  },
  sectionTitle: {
    fontSize: FONTS.sizes.xl,
    fontWeight: FONTS.weights.bold,
    color: COLORS.textPrimary,
    marginBottom: 4,
  },
  sectionSubtitle: {
    fontSize: FONTS.sizes.md,
    color: COLORS.textSecondary,
  },
  tournamentCard: {
    backgroundColor: COLORS.surface,
    borderRadius: DIMENSIONS.borderRadius.lg,
    padding: DIMENSIONS.spacing.lg,
    marginBottom: DIMENSIONS.spacing.md,
    borderLeftWidth: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: DIMENSIONS.spacing.md,
  },
  gameModeTag: {
    paddingHorizontal: DIMENSIONS.spacing.md,
    paddingVertical: 6,
    borderRadius: DIMENSIONS.borderRadius.sm,
  },
  gameModeText: {
    fontSize: FONTS.sizes.sm,
    fontWeight: FONTS.weights.bold,
  },
  playersInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    paddingHorizontal: DIMENSIONS.spacing.sm,
    paddingVertical: 4,
    borderRadius: DIMENSIONS.borderRadius.sm,
  },
  playersIcon: {
    fontSize: 14,
    marginRight: 4,
  },
  playersText: {
    fontSize: FONTS.sizes.sm,
    fontWeight: FONTS.weights.medium,
    color: COLORS.textPrimary,
  },
  cardBody: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  tournamentInfo: {
    flex: 1,
    marginRight: DIMENSIONS.spacing.md,
  },
  tournamentName: {
    fontSize: FONTS.sizes.lg,
    fontWeight: FONTS.weights.semiBold,
    color: COLORS.textPrimary,
    marginBottom: 4,
  },
  mapText: {
    fontSize: FONTS.sizes.sm,
    color: COLORS.textSecondary,
    marginTop: 2,
  },
  dateTime: {
    fontSize: FONTS.sizes.sm,
    color: COLORS.textSecondary,
    marginBottom: 4,
  },
  prizeSection: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: DIMENSIONS.spacing.sm,
    backgroundColor: 'rgba(255, 215, 0, 0.1)',
    paddingHorizontal: DIMENSIONS.spacing.sm,
    paddingVertical: DIMENSIONS.spacing.xs,
    borderRadius: DIMENSIONS.borderRadius.sm,
  },
  prizeIcon: {
    marginRight: DIMENSIONS.spacing.sm,
  },
  prizeEmoji: {
    fontSize: 16,
  },
  prizeInfo: {
    flex: 1,
  },
  prizeLabel: {
    fontSize: FONTS.sizes.xs,
    color: COLORS.textSecondary,
    marginBottom: 1,
  },
  prizeAmount: {
    fontSize: FONTS.sizes.sm,
    fontWeight: FONTS.weights.bold,
    color: COLORS.accent,
  },
  entrySection: {
    alignItems: 'flex-end',
    justifyContent: 'flex-start',
  },
  entryLabel: {
    fontSize: FONTS.sizes.xs,
    color: COLORS.textSecondary,
    marginBottom: 2,
  },
  entryAmount: {
    fontSize: FONTS.sizes.lg,
    fontWeight: FONTS.weights.bold,
    color: COLORS.textPrimary,
  },
  loadMoreButton: {
    backgroundColor: COLORS.textPrimary,
    paddingVertical: DIMENSIONS.spacing.md,
    paddingHorizontal: DIMENSIONS.spacing.lg,
    borderRadius: DIMENSIONS.borderRadius.lg,
    alignItems: 'center',
    marginTop: DIMENSIONS.spacing.lg,
    flexDirection: 'row',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  loadMoreText: {
    fontSize: FONTS.sizes.md,
    fontWeight: FONTS.weights.medium,
    color: COLORS.background,
    marginRight: DIMENSIONS.spacing.sm,
  },
  loadMoreIcon: {
    fontSize: 16,
    color: COLORS.background,
  },

  // My Tournaments Section Styles
  myTournamentsContainer: {
    paddingHorizontal: DIMENSIONS.spacing.lg,
    marginBottom: DIMENSIONS.spacing.xl,
  },
  myTournamentsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: DIMENSIONS.spacing.lg,
  },
  myTournamentsTitleSection: {
    flex: 1,
  },
  myTournamentsTitle: {
    fontSize: FONTS.sizes.xl,
    fontWeight: FONTS.weights.bold,
    color: COLORS.textPrimary,
    marginBottom: 4,
  },
  myTournamentsSubtitle: {
    fontSize: FONTS.sizes.sm,
    color: COLORS.textSecondary,
  },
  viewAllButton: {
    backgroundColor: COLORS.accent,
    paddingHorizontal: DIMENSIONS.spacing.md,
    paddingVertical: DIMENSIONS.spacing.sm,
    borderRadius: DIMENSIONS.borderRadius.lg,
    flexDirection: 'row',
    alignItems: 'center',
    shadowColor: COLORS.accent,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 3,
  },
  viewAllButtonText: {
    fontSize: FONTS.sizes.sm,
    fontWeight: FONTS.weights.medium,
    color: COLORS.background,
    marginRight: DIMENSIONS.spacing.xs,
  },
  viewAllButtonIcon: {
    fontSize: FONTS.sizes.sm,
    color: COLORS.background,
    fontWeight: FONTS.weights.bold,
  },
  horizontalScrollContent: {
    paddingRight: DIMENSIONS.spacing.lg,
  },
  myTournamentCard: {
    backgroundColor: COLORS.surface,
    borderRadius: DIMENSIONS.borderRadius.lg,
    padding: DIMENSIONS.spacing.lg,
    marginRight: DIMENSIONS.spacing.md,
    width: 240,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.15,
    shadowRadius: 6,
    elevation: 4,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  myTournamentCardHeader: {
    marginBottom: DIMENSIONS.spacing.md,
  },
  myTournamentName: {
    fontSize: FONTS.sizes.md,
    fontWeight: FONTS.weights.bold,
    color: COLORS.textPrimary,
    marginBottom: DIMENSIONS.spacing.sm,
    lineHeight: 20,
  },
  myTournamentStatusBadge: {
    alignSelf: 'flex-start',
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    paddingHorizontal: DIMENSIONS.spacing.sm,
    paddingVertical: DIMENSIONS.spacing.xs,
    borderRadius: DIMENSIONS.borderRadius.sm,
  },
  myTournamentStatusText: {
    fontSize: FONTS.sizes.xs,
    fontWeight: FONTS.weights.medium,
    color: COLORS.accent,
  },
  myTournamentCardBody: {
    gap: DIMENSIONS.spacing.sm,
  },
  myTournamentTeamInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: DIMENSIONS.spacing.xs,
  },
  myTournamentTeamLabel: {
    fontSize: FONTS.sizes.sm,
    color: COLORS.textSecondary,
    marginRight: DIMENSIONS.spacing.xs,
  },
  myTournamentTeamName: {
    fontSize: FONTS.sizes.sm,
    fontWeight: FONTS.weights.medium,
    color: COLORS.accent,
  },
  myTournamentDateTime: {
    gap: DIMENSIONS.spacing.xs,
  },
  myTournamentDate: {
    fontSize: FONTS.sizes.sm,
    color: COLORS.textPrimary,
    fontWeight: FONTS.weights.medium,
  },
  myTournamentTime: {
    fontSize: FONTS.sizes.sm,
    color: COLORS.textSecondary,
  },
  myTournamentPrize: {
    marginTop: DIMENSIONS.spacing.xs,
    paddingTop: DIMENSIONS.spacing.sm,
    borderTopWidth: 1,
    borderTopColor: 'rgba(255, 255, 255, 0.1)',
  },
  myTournamentPrizeText: {
    fontSize: FONTS.sizes.sm,
    fontWeight: FONTS.weights.bold,
    color: COLORS.accent,
  },
  completePaymentButton: {
    backgroundColor: COLORS.accent,
    paddingVertical: DIMENSIONS.spacing.sm,
    paddingHorizontal: DIMENSIONS.spacing.md,
    borderRadius: DIMENSIONS.borderRadius.md,
    marginTop: DIMENSIONS.spacing.sm,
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

  // Loading, Error, and Empty State Styles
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
  emptyText: {
    fontSize: FONTS.sizes.md,
    color: COLORS.textSecondary,
    marginBottom: DIMENSIONS.spacing.md,
    textAlign: 'center',
  },
  refreshButton: {
    backgroundColor: COLORS.surface,
    paddingHorizontal: DIMENSIONS.spacing.lg,
    paddingVertical: DIMENSIONS.spacing.md,
    borderRadius: DIMENSIONS.borderRadius.lg,
    borderWidth: 1,
    borderColor: COLORS.primary,
  },
  refreshButtonText: {
    fontSize: FONTS.sizes.md,
    fontWeight: FONTS.weights.medium,
    color: COLORS.primary,
  },
});

export default DashboardScreen;
