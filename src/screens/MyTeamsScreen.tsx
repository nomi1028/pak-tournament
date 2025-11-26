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
import { useNavigation, useFocusEffect, useRoute } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RouteProp } from '@react-navigation/native';
import { useCallback } from 'react';
import { COLORS, FONTS, DIMENSIONS } from '../constants';
import { RootStackParamList } from '../navigation/AppNavigator';
import { TabParamList } from '../navigation/TabNavigator';
import { useTeams } from '../hooks/useTeams';
import { Team } from '../types';

type MyTeamsNavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  'MainApp'
>;

const MyTeamsScreen: React.FC = () => {
  const navigation = useNavigation<MyTeamsNavigationProp>();
  const route = useRoute<RouteProp<TabParamList, 'Teams'>>();
  const { teams, loading, error, refetch, createTeam, deleteTeam } = useTeams();
  const [isCreating, setIsCreating] = useState(false);
  const hasRefreshedRef = useRef(false);
  const lastRefreshRef = useRef(0);

  // Handle refresh parameter from navigation
  useEffect(() => {
    if (route.params?.refreshTeams) {
      refetch();
      // Clear the parameter to prevent repeated refreshes
      navigation.setParams(undefined);
    }
  }, [route.params?.refreshTeams, refetch, navigation]);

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

  const handleCreateTeam = () => {
    navigation.navigate('CreateTeam');
  };

  const handleDeleteTeam = (teamId: string, teamName: string) => {
    Alert.alert(
      'Delete Team',
      `Are you sure you want to delete "${teamName}"? This action cannot be undone.`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async () => {
            try {
              await deleteTeam(teamId);
              Alert.alert('Success', 'Team deleted successfully!');
            } catch (err) {
              Alert.alert('Error', 'Failed to delete team. Please try again.');
            }
          },
        },
      ]
    );
  };

  const handleManageTeam = (team: Team) => {
    navigation.navigate('TeamDetails', { team });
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
      <Text style={styles.emptyText}>No teams created yet</Text>
      <Text style={styles.emptySubtext}>
        Create your first team to start participating in tournaments
      </Text>
      <TouchableOpacity style={styles.createButton} onPress={handleCreateTeam}>
        <Text style={styles.createButtonText}>Create Team</Text>
      </TouchableOpacity>
    </View>
  );

  const renderTeamCard = (team: Team) => (
    <TouchableOpacity
      key={team.id}
      style={styles.teamCard}
      onPress={() => handleManageTeam(team)}
      activeOpacity={0.8}
    >
      <View style={styles.teamCardHeader}>
        <View style={styles.teamInfo}>
          <Text style={styles.teamName}>{team.name}</Text>
          <Text style={styles.teamMembers}>
            {team.members.length} member{team.members.length !== 1 ? 's' : ''}
          </Text>
        </View>
        <View style={styles.teamActions}>
          <TouchableOpacity
            style={styles.addMemberButton}
            onPress={() => handleManageTeam(team)}
          >
            <Text style={styles.addMemberButtonText}>+</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.deleteButton}
            onPress={() => handleDeleteTeam(team.id, team.name)}
          >
            <Text style={styles.deleteButtonText}>🗑️</Text>
          </TouchableOpacity>
        </View>
      </View>
      
      <View style={styles.teamMembersList}>
        {team.members.map((member, index) => (
          <View key={member.id} style={styles.memberItem}>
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
          </View>
        ))}
      </View>
    </TouchableOpacity>
  );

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
              <Text style={styles.greeting}>Good Evening</Text>
              <Text style={styles.username}>Aazaan Ak</Text>
            </View>
          </TouchableOpacity>
        </View>

        {/* Teams Section */}
        <View style={styles.teamsContainer}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>My Teams</Text>
            <View style={styles.headerActions}>
              <TouchableOpacity
                style={styles.refreshButton}
                onPress={refetch}
                disabled={loading}
              >
                <Text style={styles.refreshButtonText}>🔄</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.createTeamButton}
                onPress={handleCreateTeam}
                disabled={isCreating}
              >
                <Text style={styles.createTeamButtonText}>
                  {isCreating ? 'Creating...' : '+ Create Team'}
                </Text>
              </TouchableOpacity>
            </View>
          </View>

          {loading && renderLoadingState()}
          {error && renderErrorState()}
          {!loading && !error && teams.length === 0 && renderEmptyState()}
          {!loading && !error && teams.length > 0 && (
            <>
              {teams.map((team) => renderTeamCard(team))}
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
  headerActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: DIMENSIONS.spacing.sm,
  },
  refreshButton: {
    backgroundColor: COLORS.surface,
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  refreshButtonText: {
    fontSize: 16,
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
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  teamCardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: DIMENSIONS.spacing.md,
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
  teamActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: DIMENSIONS.spacing.sm,
  },
  addMemberButton: {
    backgroundColor: COLORS.accent,
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
  addMemberButtonText: {
    fontSize: 16,
    fontWeight: FONTS.weights.bold,
    color: COLORS.background,
  },
  deleteButton: {
    padding: DIMENSIONS.spacing.sm,
  },
  deleteButtonText: {
    fontSize: 18,
  },
  teamMembersList: {
    gap: DIMENSIONS.spacing.sm,
  },
  memberItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: DIMENSIONS.borderRadius.sm,
    padding: DIMENSIONS.spacing.sm,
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

export default MyTeamsScreen;
