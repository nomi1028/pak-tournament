import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Alert,
  ActivityIndicator,
  Modal,
} from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RouteProp } from '@react-navigation/native';
import { COLORS, FONTS, DIMENSIONS } from '../constants';
import { RootStackParamList } from '../navigation/AppNavigator';
import { TeamService } from '../services/teamService';
import { Team, TeamMember } from '../types';

type TeamDetailsNavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  'TeamDetails'
>;
type TeamDetailsRouteProp = RouteProp<RootStackParamList, 'TeamDetails'>;

const TeamDetailsScreen: React.FC = () => {
  const navigation = useNavigation<TeamDetailsNavigationProp>();
  const route = useRoute<TeamDetailsRouteProp>();
  const { team: initialTeam } = route.params;
  
  const [team, setTeam] = useState<Team>(initialTeam);
  const [loading, setLoading] = useState(false);
  const [showAddMemberModal, setShowAddMemberModal] = useState(false);
  const [memberData, setMemberData] = useState({
    gameUsername: '',
    pubgMobileId: '',
    pubgPcId: '',
    pubgLiteId: '',
  });

  const handleAddMember = async () => {
    if (!memberData.gameUsername.trim()) {
      Alert.alert('Error', 'Game username is required');
      return;
    }

    try {
      setLoading(true);
      const response = await TeamService.addTeamMember(team.id, {
        gameUsername: memberData.gameUsername.trim(),
        pubgMobileId: memberData.pubgMobileId.trim() || undefined,
        pubgPcId: memberData.pubgPcId.trim() || undefined,
        pubgLiteId: memberData.pubgLiteId.trim() || undefined,
      });

      // Update local team state
      setTeam(prev => ({
        ...prev,
        members: [...prev.members, response.member]
      }));

      // Reset form
      setMemberData({
        gameUsername: '',
        pubgMobileId: '',
        pubgPcId: '',
        pubgLiteId: '',
      });
      setShowAddMemberModal(false);
      
      Alert.alert('Success', 'Team member added successfully!');
    } catch (error) {
      Alert.alert('Error', 'Failed to add team member. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteMember = (memberId: string, memberName: string) => {
    Alert.alert(
      'Delete Member',
      `Are you sure you want to remove "${memberName}" from the team?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async () => {
            try {
              setLoading(true);
              await TeamService.removeTeamMember(team.id, memberId);
              
              // Update local team state
              setTeam(prev => ({
                ...prev,
                members: prev.members.filter(member => member.id !== memberId)
              }));
              
              Alert.alert('Success', 'Team member removed successfully!');
            } catch (error) {
              Alert.alert('Error', 'Failed to remove team member. Please try again.');
            } finally {
              setLoading(false);
            }
          },
        },
      ]
    );
  };

  const renderMemberCard = (member: TeamMember) => (
    <View key={member.id} style={styles.memberCard}>
      <View style={styles.memberHeader}>
        <View style={styles.memberAvatar}>
          <Text style={styles.memberAvatarText}>
            {member.gameUsername.charAt(0).toUpperCase()}
          </Text>
        </View>
        <View style={styles.memberInfo}>
          <Text style={styles.memberName}>{member.gameUsername}</Text>
          {member.isLeader && (
            <Text style={styles.leaderBadge}>Team Leader</Text>
          )}
        </View>
        {!member.isLeader && (
          <TouchableOpacity
            style={styles.deleteMemberButton}
            onPress={() => handleDeleteMember(member.id, member.gameUsername)}
          >
            <Text style={styles.deleteMemberButtonText}>🗑️</Text>
          </TouchableOpacity>
        )}
      </View>
      
      {(member.pubgMobileId || member.pubgPcId || member.pubgLiteId) && (
        <View style={styles.memberDetails}>
          {member.pubgMobileId && (
            <Text style={styles.memberDetailText}>
              Mobile ID: {member.pubgMobileId}
            </Text>
          )}
          {member.pubgPcId && (
            <Text style={styles.memberDetailText}>
              PC ID: {member.pubgPcId}
            </Text>
          )}
          {member.pubgLiteId && (
            <Text style={styles.memberDetailText}>
              Lite ID: {member.pubgLiteId}
            </Text>
          )}
        </View>
      )}
    </View>
  );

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
            onPress={() => {
              navigation.navigate('MainApp', { 
                screen: 'Teams',
                params: { refreshTeams: true }
              });
            }}
          >
            <Text style={styles.backButtonText}>← Back</Text>
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Team Details</Text>
        </View>

        {/* Team Info */}
        <View style={styles.teamInfo}>
          <Text style={styles.teamName}>{team.name}</Text>
          <Text style={styles.teamMembersCount}>
            {team.members.length} member{team.members.length !== 1 ? 's' : ''}
          </Text>
        </View>

        {/* Team Members */}
        <View style={styles.membersSection}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Team Members</Text>
            <TouchableOpacity
              style={styles.addMemberButton}
              onPress={() => setShowAddMemberModal(true)}
            >
              <Text style={styles.addMemberButtonText}>+ Add Member</Text>
            </TouchableOpacity>
          </View>

          {team.members.length === 0 ? (
            <View style={styles.emptyMembers}>
              <Text style={styles.emptyMembersText}>No members added yet</Text>
              <Text style={styles.emptyMembersSubtext}>
                Add team members to start building your squad
              </Text>
            </View>
          ) : (
            <View style={styles.membersList}>
              {team.members.map((member) => renderMemberCard(member))}
            </View>
          )}
        </View>
      </ScrollView>

      {/* Add Member Modal */}
      <Modal
        visible={showAddMemberModal}
        transparent={true}
        animationType="slide"
        onRequestClose={() => setShowAddMemberModal(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Add Team Member</Text>
              <TouchableOpacity
                style={styles.closeButton}
                onPress={() => setShowAddMemberModal(false)}
              >
                <Text style={styles.closeButtonText}>✕</Text>
              </TouchableOpacity>
            </View>

            <View style={styles.form}>
              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>Game Username *</Text>
                <TextInput
                  style={styles.textInput}
                  placeholder="Enter game username"
                  placeholderTextColor={COLORS.textSecondary}
                  value={memberData.gameUsername}
                  onChangeText={(text) => setMemberData(prev => ({ ...prev, gameUsername: text }))}
                />
              </View>

              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>PUBG Mobile ID (Optional)</Text>
                <TextInput
                  style={styles.textInput}
                  placeholder="Enter PUBG Mobile ID"
                  placeholderTextColor={COLORS.textSecondary}
                  value={memberData.pubgMobileId}
                  onChangeText={(text) => setMemberData(prev => ({ ...prev, pubgMobileId: text }))}
                />
              </View>

              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>PUBG PC ID (Optional)</Text>
                <TextInput
                  style={styles.textInput}
                  placeholder="Enter PUBG PC ID"
                  placeholderTextColor={COLORS.textSecondary}
                  value={memberData.pubgPcId}
                  onChangeText={(text) => setMemberData(prev => ({ ...prev, pubgPcId: text }))}
                />
              </View>

              <View style={styles.inputGroup}>
                <Text style={styles.inputLabel}>PUBG Lite ID (Optional)</Text>
                <TextInput
                  style={styles.textInput}
                  placeholder="Enter PUBG Lite ID"
                  placeholderTextColor={COLORS.textSecondary}
                  value={memberData.pubgLiteId}
                  onChangeText={(text) => setMemberData(prev => ({ ...prev, pubgLiteId: text }))}
                />
              </View>
            </View>

            <View style={styles.modalActions}>
              <TouchableOpacity
                style={styles.cancelButton}
                onPress={() => setShowAddMemberModal(false)}
              >
                <Text style={styles.cancelButtonText}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.addButton, loading && styles.addButtonDisabled]}
                onPress={handleAddMember}
                disabled={loading}
              >
                {loading ? (
                  <ActivityIndicator size="small" color={COLORS.background} />
                ) : (
                  <Text style={styles.addButtonText}>Add Member</Text>
                )}
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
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

  // Team Info
  teamInfo: {
    paddingHorizontal: DIMENSIONS.spacing.lg,
    marginBottom: DIMENSIONS.spacing.lg,
  },
  teamName: {
    fontSize: FONTS.sizes.xxl,
    fontWeight: FONTS.weights.bold,
    color: COLORS.textPrimary,
    marginBottom: 8,
  },
  teamMembersCount: {
    fontSize: FONTS.sizes.md,
    color: COLORS.textSecondary,
  },

  // Members Section
  membersSection: {
    paddingHorizontal: DIMENSIONS.spacing.lg,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: DIMENSIONS.spacing.lg,
  },
  sectionTitle: {
    fontSize: FONTS.sizes.lg,
    fontWeight: FONTS.weights.bold,
    color: COLORS.textPrimary,
  },
  addMemberButton: {
    backgroundColor: COLORS.accent,
    paddingHorizontal: DIMENSIONS.spacing.md,
    paddingVertical: DIMENSIONS.spacing.sm,
    borderRadius: DIMENSIONS.borderRadius.lg,
  },
  addMemberButtonText: {
    fontSize: FONTS.sizes.sm,
    fontWeight: FONTS.weights.medium,
    color: COLORS.background,
  },

  // Members List
  membersList: {
    gap: DIMENSIONS.spacing.md,
  },
  memberCard: {
    backgroundColor: COLORS.surface,
    borderRadius: DIMENSIONS.borderRadius.lg,
    padding: DIMENSIONS.spacing.lg,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  memberHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: DIMENSIONS.spacing.sm,
  },
  memberAvatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: COLORS.accent,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: DIMENSIONS.spacing.md,
  },
  memberAvatarText: {
    fontSize: FONTS.sizes.md,
    fontWeight: FONTS.weights.bold,
    color: COLORS.background,
  },
  memberInfo: {
    flex: 1,
  },
  memberName: {
    fontSize: FONTS.sizes.lg,
    fontWeight: FONTS.weights.semiBold,
    color: COLORS.textPrimary,
    marginBottom: 4,
  },
  leaderBadge: {
    fontSize: FONTS.sizes.sm,
    color: COLORS.accent,
    fontWeight: FONTS.weights.bold,
  },
  deleteMemberButton: {
    padding: DIMENSIONS.spacing.sm,
  },
  deleteMemberButtonText: {
    fontSize: 16,
  },
  memberDetails: {
    paddingTop: DIMENSIONS.spacing.sm,
    borderTopWidth: 1,
    borderTopColor: 'rgba(255, 255, 255, 0.1)',
  },
  memberDetailText: {
    fontSize: FONTS.sizes.sm,
    color: COLORS.textSecondary,
    marginBottom: 2,
  },

  // Empty State
  emptyMembers: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: DIMENSIONS.spacing.xl,
    backgroundColor: COLORS.surface,
    borderRadius: DIMENSIONS.borderRadius.lg,
  },
  emptyMembersText: {
    fontSize: FONTS.sizes.lg,
    fontWeight: FONTS.weights.bold,
    color: COLORS.textPrimary,
    marginBottom: DIMENSIONS.spacing.sm,
  },
  emptyMembersSubtext: {
    fontSize: FONTS.sizes.md,
    color: COLORS.textSecondary,
    textAlign: 'center',
  },

  // Modal Styles
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: COLORS.surface,
    borderTopLeftRadius: DIMENSIONS.borderRadius.xl,
    borderTopRightRadius: DIMENSIONS.borderRadius.xl,
    paddingHorizontal: DIMENSIONS.spacing.lg,
    paddingTop: DIMENSIONS.spacing.lg,
    paddingBottom: DIMENSIONS.spacing.xl,
    maxHeight: '80%',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: DIMENSIONS.spacing.lg,
  },
  modalTitle: {
    fontSize: FONTS.sizes.xl,
    fontWeight: FONTS.weights.bold,
    color: COLORS.textPrimary,
  },
  closeButton: {
    padding: DIMENSIONS.spacing.sm,
  },
  closeButtonText: {
    fontSize: 20,
    color: COLORS.textSecondary,
  },
  form: {
    gap: DIMENSIONS.spacing.md,
  },
  inputGroup: {
    marginBottom: DIMENSIONS.spacing.md,
  },
  inputLabel: {
    fontSize: FONTS.sizes.sm,
    fontWeight: FONTS.weights.medium,
    color: COLORS.textPrimary,
    marginBottom: DIMENSIONS.spacing.sm,
  },
  textInput: {
    backgroundColor: COLORS.background,
    borderRadius: DIMENSIONS.borderRadius.lg,
    paddingHorizontal: DIMENSIONS.spacing.lg,
    paddingVertical: DIMENSIONS.spacing.md,
    fontSize: FONTS.sizes.md,
    color: COLORS.textPrimary,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  modalActions: {
    flexDirection: 'row',
    gap: DIMENSIONS.spacing.md,
    marginTop: DIMENSIONS.spacing.lg,
  },
  cancelButton: {
    flex: 1,
    backgroundColor: 'transparent',
    paddingVertical: DIMENSIONS.spacing.md,
    borderRadius: DIMENSIONS.borderRadius.lg,
    borderWidth: 1,
    borderColor: COLORS.textSecondary,
    alignItems: 'center',
  },
  cancelButtonText: {
    fontSize: FONTS.sizes.md,
    fontWeight: FONTS.weights.medium,
    color: COLORS.textSecondary,
  },
  addButton: {
    flex: 1,
    backgroundColor: COLORS.accent,
    paddingVertical: DIMENSIONS.spacing.md,
    borderRadius: DIMENSIONS.borderRadius.lg,
    alignItems: 'center',
  },
  addButtonDisabled: {
    opacity: 0.7,
  },
  addButtonText: {
    fontSize: FONTS.sizes.md,
    fontWeight: FONTS.weights.medium,
    color: COLORS.background,
  },
});

export default TeamDetailsScreen;
