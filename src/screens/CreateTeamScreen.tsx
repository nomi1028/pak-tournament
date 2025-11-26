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
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { COLORS, FONTS, DIMENSIONS } from '../constants';
import { RootStackParamList } from '../navigation/AppNavigator';
import { TeamService } from '../services/teamService';

type CreateTeamNavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  'CreateTeam'
>;

const CreateTeamScreen: React.FC = () => {
  const navigation = useNavigation<CreateTeamNavigationProp>();
  const [teamName, setTeamName] = useState('');
  const [loading, setLoading] = useState(false);

  const handleCreateTeam = async () => {
    if (!teamName.trim()) {
      Alert.alert('Error', 'Please enter a team name');
      return;
    }

    try {
      setLoading(true);
      await TeamService.createTeam(teamName.trim());
      Alert.alert(
        'Success',
        'Team created successfully!',
        [
          {
            text: 'OK',
            onPress: () => {
              navigation.navigate('MainApp', { 
                screen: 'Teams',
                params: { refreshTeams: true }
              });
            },
          },
        ]
      );
    } catch (error) {
      Alert.alert('Error', 'Failed to create team. Please try again.');
    } finally {
      setLoading(false);
    }
  };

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
          <Text style={styles.headerTitle}>Create Team</Text>
        </View>

        {/* Form */}
        <View style={styles.form}>
          <View style={styles.formHeader}>
            <Text style={styles.formTitle}>Team Information</Text>
            <Text style={styles.formSubtitle}>
              Create a new team to participate in tournaments
            </Text>
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>Team Name *</Text>
            <TextInput
              style={styles.textInput}
              placeholder="Enter your team name"
              placeholderTextColor={COLORS.textSecondary}
              value={teamName}
              onChangeText={setTeamName}
              maxLength={30}
              autoCapitalize="words"
            />
            <Text style={styles.characterCount}>{teamName.length}/30</Text>
          </View>

          <View style={styles.infoCard}>
            <Text style={styles.infoTitle}>📝 Team Creation Info</Text>
            <Text style={styles.infoText}>
              • You will be automatically added as the team leader
            </Text>
            <Text style={styles.infoText}>
              • You can add team members after creating the team
            </Text>
            <Text style={styles.infoText}>
              • Team name must be unique across the platform
            </Text>
          </View>

          <TouchableOpacity
            style={[styles.createButton, loading && styles.createButtonDisabled]}
            onPress={handleCreateTeam}
            disabled={loading || !teamName.trim()}
          >
            {loading ? (
              <ActivityIndicator size="small" color={COLORS.background} />
            ) : (
              <Text style={styles.createButtonText}>Create Team</Text>
            )}
          </TouchableOpacity>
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

  // Form Styles
  form: {
    paddingHorizontal: DIMENSIONS.spacing.lg,
  },
  formHeader: {
    marginBottom: DIMENSIONS.spacing.xl,
  },
  formTitle: {
    fontSize: FONTS.sizes.xl,
    fontWeight: FONTS.weights.bold,
    color: COLORS.textPrimary,
    marginBottom: DIMENSIONS.spacing.sm,
  },
  formSubtitle: {
    fontSize: FONTS.sizes.md,
    color: COLORS.textSecondary,
  },
  inputGroup: {
    marginBottom: DIMENSIONS.spacing.xl,
  },
  inputLabel: {
    fontSize: FONTS.sizes.md,
    fontWeight: FONTS.weights.medium,
    color: COLORS.textPrimary,
    marginBottom: DIMENSIONS.spacing.sm,
  },
  textInput: {
    backgroundColor: COLORS.surface,
    borderRadius: DIMENSIONS.borderRadius.lg,
    paddingHorizontal: DIMENSIONS.spacing.lg,
    paddingVertical: DIMENSIONS.spacing.lg,
    fontSize: FONTS.sizes.md,
    color: COLORS.textPrimary,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  characterCount: {
    fontSize: FONTS.sizes.sm,
    color: COLORS.textSecondary,
    textAlign: 'right',
    marginTop: DIMENSIONS.spacing.xs,
  },
  infoCard: {
    backgroundColor: COLORS.surface,
    borderRadius: DIMENSIONS.borderRadius.lg,
    padding: DIMENSIONS.spacing.lg,
    marginBottom: DIMENSIONS.spacing.xl,
    borderLeftWidth: 4,
    borderLeftColor: COLORS.accent,
  },
  infoTitle: {
    fontSize: FONTS.sizes.md,
    fontWeight: FONTS.weights.bold,
    color: COLORS.textPrimary,
    marginBottom: DIMENSIONS.spacing.sm,
  },
  infoText: {
    fontSize: FONTS.sizes.sm,
    color: COLORS.textSecondary,
    marginBottom: DIMENSIONS.spacing.xs,
  },
  createButton: {
    backgroundColor: COLORS.accent,
    paddingVertical: DIMENSIONS.spacing.lg,
    borderRadius: DIMENSIONS.borderRadius.lg,
    alignItems: 'center',
    shadowColor: COLORS.accent,
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 4,
  },
  createButtonDisabled: {
    opacity: 0.7,
  },
  createButtonText: {
    fontSize: FONTS.sizes.lg,
    fontWeight: FONTS.weights.bold,
    color: COLORS.background,
  },
});

export default CreateTeamScreen;
