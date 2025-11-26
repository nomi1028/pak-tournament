import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  Image,
  ImageBackground,
  TextInput,
} from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RouteProp } from '@react-navigation/native';
import { COLORS, FONTS, DIMENSIONS } from '../constants';
import { RootStackParamList } from '../navigation/AppNavigator';
import { Alert } from 'react-native';

type TeamMembersNavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  'TeamMembers'
>;

type TeamMembersRouteProp = RouteProp<RootStackParamList, 'TeamMembers'>;

interface PlayerData {
  name: string;
  uid: string;
}

const TeamMembersScreen: React.FC = () => {
  const navigation = useNavigation<TeamMembersNavigationProp>();
  const route = useRoute<TeamMembersRouteProp>();
  const { tournamentData } = route.params;

  const [players, setPlayers] = useState<PlayerData[]>(
    Array.from({ length: tournamentData.players }, () => ({
      name: '',
      uid: '',
    })),
  );
  const [loading, setLoading] = useState(false);

  const handleProfilePress = () => {
    console.log('Profile pressed');
  };

  const handlePlayerChange = (
    index: number,
    field: 'name' | 'uid',
    value: string,
  ) => {
    const updatedPlayers = [...players];
    updatedPlayers[index][field] = value;
    setPlayers(updatedPlayers);
  };

  const validateTeamData = () => {
    for (let i = 0; i < players.length; i++) {
      if (!players[i].name.trim()) {
        Alert.alert('Error', `Please enter name for Player ${i + 1}`);
        return false;
      }
      if (!players[i].uid.trim()) {
        Alert.alert('Error', `Please enter U ID for Player ${i + 1}`);
        return false;
      }
    }
    return true;
  };

  const handleConfirm = async () => {
    console.log("handleConfirm called");
    console.log("players:", players);
    if (!validateTeamData()) {
      console.log("Validation failed");
      return;
    }

    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      console.log("Navigating to CongratulationsTeam");
      navigation.navigate('CongratulationsTeam', {
        tournamentData: {
          ...tournamentData,
          teamMembers: players,
        },
      });
    }, 1000);
  };

  const getTeamTypeTitle = () => {
    if (tournamentData.players === 1) return 'SOLO';
    if (tournamentData.players === 2) return 'DUAL';
    if (tournamentData.players === 4) return 'SQUAD';
    return `${tournamentData.players} PLAYERS`;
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

        {/* Team Type Header */}
        <View style={styles.teamTypeHeader}>
          <Text style={styles.teamTypeTitle}>{getTeamTypeTitle()}</Text>
          <Text style={styles.teamTypeSubtitle}>Select your team</Text>
        </View>

        {/* Tournament Banner */}
        <View style={styles.tournamentBanner}>
          <ImageBackground
            source={require('../assets/banner1.png')}
            style={styles.bannerImage}
            imageStyle={styles.bannerImageStyle}
          >
            <View style={styles.bannerOverlay}>
              <Image
                source={require('../assets/pubg.png')}
                style={styles.gameIcon}
                resizeMode="contain"
              />
            </View>
          </ImageBackground>
        </View>

        {/* Team Info Section */}
        <View style={styles.teamInfoSection}>
          <View style={styles.teamInfoCard}>
            <Text style={styles.teamNameLabel}>
              Team: {tournamentData.teamName}
            </Text>
            <Text style={styles.tournamentDetails}>
              {tournamentData.gameMode} •{' '}
              {tournamentData.mapName || 'Arena Mode'}
            </Text>
          </View>
        </View>

        {/* Team Members Section */}
        <View style={styles.teamMembersSection}>
          <View style={styles.teamInfoRow}>
            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Team Tag</Text>
              <TextInput
                style={styles.teamTagInput}
                placeholder=""
                placeholderTextColor={COLORS.textSecondary}
                maxLength={10}
              />
            </View>
            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Logo</Text>
              <TouchableOpacity style={styles.logoButton}>
                <Text style={styles.logoButtonText}>+</Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Players Section */}
          {players.map((player, index) => (
            <View key={index} style={styles.playerSection}>
              <Text style={styles.playerTitle}>Player {index + 1}</Text>
              <View style={styles.playerInputRow}>
                <View style={styles.playerInputGroup}>
                  <TextInput
                    style={styles.playerInput}
                    placeholder="Name"
                    placeholderTextColor={COLORS.textSecondary}
                    value={player.name}
                    onChangeText={value =>
                      handlePlayerChange(index, 'name', value)
                    }
                    maxLength={20}
                  />
                </View>
                <View style={styles.playerInputGroup}>
                  <TextInput
                    style={styles.playerInput}
                    placeholder="U ID"
                    placeholderTextColor={COLORS.textSecondary}
                    value={player.uid}
                    onChangeText={value =>
                      handlePlayerChange(index, 'uid', value)
                    }
                    maxLength={20}
                  />
                </View>
              </View>
            </View>
          ))}

          {/* Confirm Button */}
          <TouchableOpacity
            style={[
              styles.confirmButton,
              loading && styles.confirmButtonDisabled,
            ]}
            onPress={handleConfirm}
            disabled={loading}
            activeOpacity={0.8}
          >
            <Text style={styles.confirmButtonText}>
              {loading ? 'Confirming...' : 'Confirm'}
            </Text>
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
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: DIMENSIONS.spacing.lg,
    paddingTop: DIMENSIONS.spacing.lg,
    paddingBottom: DIMENSIONS.spacing.lg,
  },
  profileSection: {
    flexDirection: 'row',
    alignItems: 'center',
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

  // Team Type Header Styles
  teamTypeHeader: {
    paddingHorizontal: DIMENSIONS.spacing.lg,
    paddingTop: DIMENSIONS.spacing.md,
    paddingBottom: DIMENSIONS.spacing.sm,
    alignItems: 'center',
  },
  teamTypeTitle: {
    fontSize: FONTS.sizes.xl,
    fontWeight: FONTS.weights.bold,
    color: COLORS.textPrimary,
    marginBottom: 4,
  },
  teamTypeSubtitle: {
    fontSize: FONTS.sizes.md,
    color: COLORS.textSecondary,
  },

  // Tournament Banner Styles
  tournamentBanner: {
    height: 150,
    marginHorizontal: DIMENSIONS.spacing.lg,
    marginBottom: DIMENSIONS.spacing.lg,
    borderRadius: DIMENSIONS.borderRadius.lg,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  bannerImage: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  bannerImageStyle: {
    borderRadius: DIMENSIONS.borderRadius.lg,
  },
  bannerOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0,0,0,0.5)',
    borderRadius: DIMENSIONS.borderRadius.lg,
    justifyContent: 'center',
    alignItems: 'center',
  },
  gameIcon: {
    width: 80,
    height: 80,
  },

  // Team Info Section Styles
  teamInfoSection: {
    paddingHorizontal: DIMENSIONS.spacing.lg,
    marginBottom: DIMENSIONS.spacing.lg,
  },
  teamInfoCard: {
    backgroundColor: COLORS.surface,
    borderRadius: DIMENSIONS.borderRadius.lg,
    padding: DIMENSIONS.spacing.lg,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  teamNameLabel: {
    fontSize: FONTS.sizes.lg,
    fontWeight: FONTS.weights.bold,
    color: COLORS.textPrimary,
    marginBottom: DIMENSIONS.spacing.xs,
  },
  tournamentDetails: {
    fontSize: FONTS.sizes.md,
    color: COLORS.textSecondary,
  },

  // Team Members Section Styles
  teamMembersSection: {
    paddingHorizontal: DIMENSIONS.spacing.lg,
  },
  teamInfoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: DIMENSIONS.spacing.lg,
  },
  inputGroup: {
    flex: 1,
    marginRight: DIMENSIONS.spacing.sm,
  },
  inputLabel: {
    fontSize: FONTS.sizes.sm,
    color: COLORS.textSecondary,
    marginBottom: DIMENSIONS.spacing.xs,
  },
  teamTagInput: {
    backgroundColor: COLORS.white,
    borderRadius: DIMENSIONS.borderRadius.lg,
    paddingHorizontal: DIMENSIONS.spacing.lg,
    paddingVertical: DIMENSIONS.spacing.md,
    fontSize: FONTS.sizes.md,
    color: COLORS.inputText,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  logoButton: {
    backgroundColor: COLORS.accent,
    borderRadius: DIMENSIONS.borderRadius.lg,
    width: 50,
    height: 50,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: COLORS.accent,
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 4,
  },
  logoButtonText: {
    fontSize: 24,
    color: COLORS.background,
    fontWeight: FONTS.weights.bold,
  },
  playerSection: {
    marginBottom: DIMENSIONS.spacing.lg,
  },
  playerTitle: {
    fontSize: FONTS.sizes.lg,
    fontWeight: FONTS.weights.semiBold,
    color: COLORS.textPrimary,
    marginBottom: DIMENSIONS.spacing.sm,
  },
  playerInputRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  playerInputGroup: {
    flex: 1,
    marginRight: DIMENSIONS.spacing.sm,
  },
  playerInput: {
    backgroundColor: COLORS.white,
    borderRadius: DIMENSIONS.borderRadius.lg,
    paddingHorizontal: DIMENSIONS.spacing.lg,
    paddingVertical: DIMENSIONS.spacing.md,
    fontSize: FONTS.sizes.md,
    color: COLORS.inputText,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  confirmButton: {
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
  confirmButtonDisabled: {
    opacity: 0.7,
  },
  confirmButtonText: {
    fontSize: FONTS.sizes.lg,
    fontWeight: FONTS.weights.bold,
    color: COLORS.textPrimary,
  },
});

export default TeamMembersScreen;
