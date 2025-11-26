import React, { useState, useEffect } from 'react';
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
} from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RouteProp } from '@react-navigation/native';
import { COLORS, FONTS, DIMENSIONS } from '../constants';
import { RootStackParamList } from '../navigation/AppNavigator';
import { useTeams } from '../hooks/useTeams';
import { Tournament, Team } from '../types';
import { TournamentService } from '../services/tournamentService';

type TeamSelectionNavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  'TeamSelection'
>;
type TeamSelectionRouteProp = RouteProp<RootStackParamList, 'TeamSelection'>;

const TeamSelectionScreen: React.FC = () => {
  const navigation = useNavigation<TeamSelectionNavigationProp>();
  const route = useRoute<TeamSelectionRouteProp>();
  const { tournamentData } = route.params;
  const { teams, loading, error, refetch } = useTeams();
  const [selectedMembers, setSelectedMembers] = useState<string[]>([]);
  const [selectedTeam, setSelectedTeam] = useState<Team | null>(null);
  const [isRegistering, setIsRegistering] = useState(false);

  useEffect(() => {
    // Get tournament category to determine team size requirements
    // For now, we'll use a default team size based on the tournament
    const requiredTeamSize = getRequiredTeamSize(tournamentData);
    console.log('Required team size:', requiredTeamSize);
  }, [tournamentData]);

  const getRequiredTeamSize = (tournament: Tournament) => {
    // This should be fetched from the tournament category
    // For now, using default values based on game mode
    switch (tournament.gameMode?.toUpperCase()) {
      case 'TDM':
        return 4;
      case 'CLASSIC':
        return 4;
      default:
        return 4;
    }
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
        return '#FF0000';
      case 'PUBG_PC':
        return '#0000FF';
      case 'PUBG_LITE':
        return '#FFD700';
      case 'TDM':
        return '#FF6B35';
      case 'CLASSIC':
        return '#32CD32';
      default:
        return '#8A2BE2';
    }
  };

  const handleTeamSelect = (team: Team) => {
    setSelectedTeam(team);
    setSelectedMembers([]);
  };

  const handleMemberToggle = (memberId: string) => {
    const requiredTeamSize = getRequiredTeamSize(tournamentData);
    setSelectedMembers(prev => {
      if (prev.includes(memberId)) {
        return prev.filter(id => id !== memberId);
      } else if (prev.length < requiredTeamSize) {
        return [...prev, memberId];
      } else {
        Alert.alert('Team Size Limit', `You can only select ${requiredTeamSize} members for this tournament.`);
        return prev;
      }
    });
  };

  const handleContinue = async () => {
    const requiredTeamSize = getRequiredTeamSize(tournamentData);
    
    if (!selectedTeam) {
      Alert.alert('Error', 'Please select a team');
      return;
    }

    if (selectedMembers.length !== requiredTeamSize) {
      Alert.alert('Error', `Please select exactly ${requiredTeamSize} team members`);
      return;
    }

    try {
      setIsRegistering(true);
      
      // Register team for tournament with selected members
      await TournamentService.registerTeam(
        tournamentData.id,
        selectedTeam.id,
        selectedMembers
      );

      // Navigate to payment screen after successful registration
      navigation.navigate('Payment', {
        tournamentData: {
          ...tournamentData,
          teamId: selectedTeam.id,
          teamName: selectedTeam.name,
          participatingMembers: selectedMembers,
        },
      });
    } catch (error) {
      Alert.alert('Registration Failed', error instanceof Error ? error.message : 'Failed to register team for tournament');
    } finally {
      setIsRegistering(false);
    }
  };

  const handleCreateNewTeam = () => {
    navigation.navigate('CreateTeam');
  };

  const renderLoadingState = () => (
    <View style={styles.loadingContainer}>
      <ActivityIndicator size="large" color={COLORS.primary} />
      <Text style={styles.loadingText}>Loading teams...</Text>
    </View>
  );

  const renderErrorState = () => (
    <View style={styles.errorContainer}>
      <Text style={styles.errorText}>Failed to load teams</Text>
      <TouchableOpacity style={styles.retryButton} onPress={refetch}>
        <Text style={styles.retryButtonText}>Retry</Text>
      </TouchableOpacity>
    </View>
  );

  const renderEmptyState = () => (
    <View style={styles.emptyContainer}>
      <Text style={styles.emptyIcon}>👥</Text>
      <Text style={styles.emptyText}>No teams available</Text>
      <Text style={styles.emptySubtext}>
        Create a team first to participate in tournaments
      </Text>
      <TouchableOpacity style={styles.createButton} onPress={handleCreateNewTeam}>
        <Text style={styles.createButtonText}>Create Team</Text>
      </TouchableOpacity>
    </View>
  );

  const renderTeamCard = (team: Team) => {
    const isSelected = selectedTeam?.id === team.id;
    const requiredTeamSize = getRequiredTeamSize(tournamentData);

    return (
      <TouchableOpacity
        key={team.id}
        style={[
          styles.teamCard,
          isSelected && styles.teamCardSelected,
        ]}
        onPress={() => handleTeamSelect(team)}
        activeOpacity={0.8}
      >
        <View style={styles.teamCardHeader}>
          <View style={styles.teamInfo}>
            <Text style={styles.teamName}>{team.name}</Text>
            <Text style={styles.teamMembers}>
              {team.members.length} member{team.members.length !== 1 ? 's' : ''}
            </Text>
          </View>
          <View style={[
            styles.selectionIndicator,
            isSelected && styles.selectionIndicatorSelected,
          ]}>
            {isSelected && <Text style={styles.checkmark}>✓</Text>}
          </View>
        </View>

        {isSelected && (
          <View style={styles.membersSection}>
            <Text style={styles.membersSectionTitle}>
              Select {requiredTeamSize} team members:
            </Text>
            <View style={styles.membersList}>
              {team.members.map((member) => {
                const isMemberSelected = selectedMembers.includes(member.id);
                return (
                  <TouchableOpacity
                    key={member.id}
                    style={[
                      styles.memberItem,
                      isMemberSelected && styles.memberItemSelected,
                    ]}
                    onPress={() => handleMemberToggle(member.id)}
                    activeOpacity={0.8}
                  >
                    <View style={styles.memberAvatar}>
                      <Text style={styles.memberAvatarText}>
                        {member.gameUsername.charAt(0).toUpperCase()}
                      </Text>
                    </View>
                    <View style={styles.memberInfo}>
                      <Text style={styles.memberName}>{member.gameUsername}</Text>
                      {member.isLeader && (
                        <Text style={styles.leaderBadge}>Leader</Text>
                      )}
                    </View>
                    <View style={[
                      styles.memberSelectionIndicator,
                      isMemberSelected && styles.memberSelectionIndicatorSelected,
                    ]}>
                      {isMemberSelected && <Text style={styles.checkmark}>✓</Text>}
                    </View>
                  </TouchableOpacity>
                );
              })}
            </View>
          </View>
        )}
      </TouchableOpacity>
    );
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

  const borderColor = getBorderColor(tournamentData.gameMode);
  const gameModeText = getGameModeText(tournamentData.gameMode);
  const requiredTeamSize = getRequiredTeamSize(tournamentData);

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => navigation.goBack()}
          >
            <Text style={styles.backButtonText}>← Back</Text>
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Select Team</Text>
        </View>

        {/* Tournament Info */}
        <View style={styles.tournamentInfo}>
          <View style={[styles.tournamentCard, { borderLeftColor: borderColor }]}>
            <View style={styles.tournamentCardHeader}>
              <View style={[styles.gameModeTag, { backgroundColor: borderColor }]}>
                <Text style={styles.gameModeText}>{gameModeText}</Text>
              </View>
              <View style={styles.teamSizeInfo}>
                <Text style={styles.teamSizeText}>{requiredTeamSize} Players</Text>
              </View>
            </View>
            <View style={styles.tournamentCardBody}>
              <Text style={styles.tournamentName}>{tournamentData.name}</Text>
              <Text style={styles.tournamentDetails}>
                {formatDate(tournamentData.startDate)} • {formatTime(tournamentData.startDate)}
              </Text>
              <Text style={styles.tournamentMap}>{tournamentData.gameMap || 'Arena Mode'}</Text>
              {tournamentData.prizePool && tournamentData.prizePool > 0 && (
                <View style={styles.prizeSection}>
                  <Text style={styles.prizeLabel}>Prize Pool</Text>
                  <Text style={styles.prizeAmount}>{tournamentData.prizePool.toLocaleString()} PKR</Text>
                </View>
              )}
            </View>
          </View>
        </View>

        {/* Teams Section */}
        <View style={styles.teamsContainer}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Select Your Team</Text>
            {teams.length === 0 && (
              <TouchableOpacity
                style={styles.createTeamButton}
                onPress={handleCreateNewTeam}
              >
                <Text style={styles.createTeamButtonText}>+ Create Team</Text>
              </TouchableOpacity>
            )}
          </View>

          {loading && renderLoadingState()}
          {error && renderErrorState()}
          {!loading && !error && teams.length === 0 && renderEmptyState()}
          {!loading && !error && teams.length > 0 && (
            <>
              {teams.map((team) => renderTeamCard(team))}
              
              {/* Continue Button */}
              {selectedTeam && selectedMembers.length === requiredTeamSize && (
                <TouchableOpacity 
                  style={[styles.continueButton, isRegistering && styles.continueButtonDisabled]} 
                  onPress={handleContinue}
                  disabled={isRegistering}
                >
                  {isRegistering ? (
                    <ActivityIndicator size="small" color={COLORS.background} />
                  ) : (
                    <Text style={styles.continueButtonText}>Register Team & Continue to Payment</Text>
                  )}
                </TouchableOpacity>
              )}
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
    alignItems: 'center',
    paddingHorizontal: DIMENSIONS.spacing.lg,
    paddingTop: DIMENSIONS.spacing.lg,
    paddingBottom: DIMENSIONS.spacing.md,
  },
  backButton: {
    marginRight: DIMENSIONS.spacing.md,
  },
  backButtonText: {
    fontSize: FONTS.sizes.md,
    color: COLORS.accent,
    fontWeight: FONTS.weights.medium,
  },
  headerTitle: {
    fontSize: FONTS.sizes.xl,
    fontWeight: FONTS.weights.bold,
    color: COLORS.textPrimary,
  },

  // Tournament Info Styles
  tournamentInfo: {
    paddingHorizontal: DIMENSIONS.spacing.lg,
    marginBottom: DIMENSIONS.spacing.lg,
  },
  tournamentCard: {
    backgroundColor: COLORS.surface,
    borderRadius: DIMENSIONS.borderRadius.lg,
    padding: DIMENSIONS.spacing.lg,
    borderLeftWidth: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  tournamentCardHeader: {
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
    color: COLORS.textPrimary,
  },
  teamSizeInfo: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    paddingHorizontal: DIMENSIONS.spacing.sm,
    paddingVertical: 4,
    borderRadius: DIMENSIONS.borderRadius.sm,
  },
  teamSizeText: {
    fontSize: FONTS.sizes.sm,
    fontWeight: FONTS.weights.medium,
    color: COLORS.textPrimary,
  },
  tournamentCardBody: {
    gap: DIMENSIONS.spacing.sm,
  },
  tournamentName: {
    fontSize: FONTS.sizes.lg,
    fontWeight: FONTS.weights.semiBold,
    color: COLORS.textPrimary,
  },
  tournamentDetails: {
    fontSize: FONTS.sizes.sm,
    color: COLORS.textSecondary,
  },
  tournamentMap: {
    fontSize: FONTS.sizes.sm,
    color: COLORS.textSecondary,
  },
  prizeSection: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 215, 0, 0.1)',
    paddingHorizontal: DIMENSIONS.spacing.sm,
    paddingVertical: DIMENSIONS.spacing.xs,
    borderRadius: DIMENSIONS.borderRadius.sm,
    alignSelf: 'flex-start',
  },
  prizeLabel: {
    fontSize: FONTS.sizes.xs,
    color: COLORS.textSecondary,
    marginRight: DIMENSIONS.spacing.xs,
  },
  prizeAmount: {
    fontSize: FONTS.sizes.sm,
    fontWeight: FONTS.weights.bold,
    color: COLORS.accent,
  },

  // Teams Section
  teamsContainer: {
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
  createTeamButton: {
    backgroundColor: COLORS.accent,
    paddingHorizontal: DIMENSIONS.spacing.md,
    paddingVertical: DIMENSIONS.spacing.sm,
    borderRadius: DIMENSIONS.borderRadius.lg,
  },
  createTeamButtonText: {
    fontSize: FONTS.sizes.sm,
    fontWeight: FONTS.weights.medium,
    color: COLORS.background,
  },

  // Team Card Styles
  teamCard: {
    backgroundColor: COLORS.surface,
    borderRadius: DIMENSIONS.borderRadius.lg,
    padding: DIMENSIONS.spacing.lg,
    marginBottom: DIMENSIONS.spacing.md,
    borderWidth: 2,
    borderColor: 'transparent',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  teamCardSelected: {
    borderColor: COLORS.accent,
  },
  teamCardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  teamInfo: {
    flex: 1,
  },
  teamName: {
    fontSize: FONTS.sizes.lg,
    fontWeight: FONTS.weights.bold,
    color: COLORS.textPrimary,
    marginBottom: 4,
  },
  teamMembers: {
    fontSize: FONTS.sizes.sm,
    color: COLORS.textSecondary,
  },
  selectionIndicator: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: COLORS.textSecondary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  selectionIndicatorSelected: {
    borderColor: COLORS.accent,
    backgroundColor: COLORS.accent,
  },
  checkmark: {
    fontSize: 14,
    fontWeight: FONTS.weights.bold,
    color: COLORS.background,
  },

  // Members Section
  membersSection: {
    marginTop: DIMENSIONS.spacing.md,
    paddingTop: DIMENSIONS.spacing.md,
    borderTopWidth: 1,
    borderTopColor: 'rgba(255, 255, 255, 0.1)',
  },
  membersSectionTitle: {
    fontSize: FONTS.sizes.md,
    fontWeight: FONTS.weights.semiBold,
    color: COLORS.textPrimary,
    marginBottom: DIMENSIONS.spacing.md,
  },
  membersList: {
    gap: DIMENSIONS.spacing.sm,
  },
  memberItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: DIMENSIONS.borderRadius.sm,
    padding: DIMENSIONS.spacing.sm,
    borderWidth: 1,
    borderColor: 'transparent',
  },
  memberItemSelected: {
    borderColor: COLORS.accent,
    backgroundColor: 'rgba(255, 215, 0, 0.1)',
  },
  memberAvatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: COLORS.accent,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: DIMENSIONS.spacing.sm,
  },
  memberAvatarText: {
    fontSize: FONTS.sizes.sm,
    fontWeight: FONTS.weights.bold,
    color: COLORS.background,
  },
  memberInfo: {
    flex: 1,
  },
  memberName: {
    fontSize: FONTS.sizes.sm,
    fontWeight: FONTS.weights.medium,
    color: COLORS.textPrimary,
  },
  leaderBadge: {
    fontSize: FONTS.sizes.xs,
    color: COLORS.accent,
    fontWeight: FONTS.weights.bold,
    marginTop: 2,
  },
  memberSelectionIndicator: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: COLORS.textSecondary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  memberSelectionIndicatorSelected: {
    borderColor: COLORS.accent,
    backgroundColor: COLORS.accent,
  },

  // Continue Button
  continueButton: {
    backgroundColor: COLORS.accent,
    paddingVertical: DIMENSIONS.spacing.md,
    paddingHorizontal: DIMENSIONS.spacing.lg,
    borderRadius: DIMENSIONS.borderRadius.lg,
    alignItems: 'center',
    marginTop: DIMENSIONS.spacing.lg,
    shadowColor: COLORS.accent,
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 4,
  },
  continueButtonDisabled: {
    opacity: 0.7,
  },
  continueButtonText: {
    fontSize: FONTS.sizes.lg,
    fontWeight: FONTS.weights.bold,
    color: COLORS.background,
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
    marginBottom: DIMENSIONS.spacing.lg,
    textAlign: 'center',
  },
  createButton: {
    backgroundColor: COLORS.accent,
    paddingHorizontal: DIMENSIONS.spacing.lg,
    paddingVertical: DIMENSIONS.spacing.md,
    borderRadius: DIMENSIONS.borderRadius.lg,
  },
  createButtonText: {
    fontSize: FONTS.sizes.md,
    fontWeight: FONTS.weights.medium,
    color: COLORS.background,
  },
});

export default TeamSelectionScreen;
