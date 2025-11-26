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

type TeamEntryNavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  'TeamEntry'
>;

type TeamEntryRouteProp = RouteProp<RootStackParamList, 'TeamEntry'>;

const TeamEntryScreen: React.FC = () => {
  const navigation = useNavigation<TeamEntryNavigationProp>();
  const route = useRoute<TeamEntryRouteProp>();
  const { tournamentData } = route.params;

  const [teamName, setTeamName] = useState('');
  const [loading, setLoading] = useState(false);

  const handleProfilePress = () => {
    console.log('Profile pressed');
  };

  const handleNext = async () => {
    if (!teamName.trim()) {
      Alert.alert('Error', 'Please enter a team name');
      return;
    }

    setLoading(true);
    // Simulate processing
    setTimeout(() => {
      setLoading(false);
      navigation.navigate('Payment', {
        tournamentData: { ...tournamentData, teamName },
      });
    }, 500);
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

        {/* Join Tournament Section with Prize Details */}
        <View style={styles.joinSection}>
          <ImageBackground
            source={require('../assets/banner1.png')}
            style={styles.joinCard}
            imageStyle={styles.joinCardImage}
          >
            <View style={styles.joinCardOverlay}>
              <View style={styles.prizeHeader}>
                <Text style={styles.prizeHeaderText}>Tournament Prizes</Text>
                <Text style={styles.prizeSubtext}>Win Big Rewards</Text>
              </View>

              {/* Prize Section */}
              <View style={styles.prizeSection}>
                <View style={styles.prizeItem}>
                  <View style={styles.trophyContainer}>
                    <Text style={styles.trophyIcon}>🥉</Text>
                  </View>
                  <Text style={styles.prizeAmount}>1,000</Text>
                  <Text style={styles.prizeLabel}>3rd Place</Text>
                </View>

                <View style={[styles.prizeItem, styles.prizeItemFirst]}>
                  <View style={styles.trophyContainer}>
                    <Text style={styles.trophyIcon}>🥇</Text>
                  </View>
                  <Text style={styles.prizeAmount}>5,000</Text>
                  <Text style={styles.prizeLabel}>Winner</Text>
                </View>

                <View style={styles.prizeItem}>
                  <View style={styles.trophyContainer}>
                    <Text style={styles.trophyIcon}>🥈</Text>
                  </View>
                  <Text style={styles.prizeAmount}>3,000</Text>
                  <Text style={styles.prizeLabel}>2nd Place</Text>
                </View>
              </View>
            </View>
          </ImageBackground>
        </View>

        {/* Team Name Entry Section */}
        <View style={styles.teamEntrySection}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Enter your Team</Text>
            <Text style={styles.sectionSubtitle}>Tournament Registration</Text>
          </View>
          {/* Team Name Input */}
          <View style={styles.teamInputContainer}>
            <Text style={styles.teamInputLabel}>Team Name</Text>
            <TextInput
              style={styles.teamInput}
              placeholder="Enter your team name"
              placeholderTextColor={COLORS.textSecondary}
              value={teamName}
              onChangeText={setTeamName}
              maxLength={30}
            />
            <Text style={styles.characterCount}>{teamName.length}/30</Text>
          </View>

          {/* Selected Tournament Card */}
          <View style={styles.selectedTournamentCard}>
            <View style={styles.cardHeader}>
              <View
                style={[styles.gameModeTag, { backgroundColor: '#FF0000' }]}
              >
                <Text style={styles.gameModeText}>
                  {tournamentData.gameMode}
                </Text>
              </View>
              <View style={styles.playersInfo}>
                <Text style={styles.playersIcon}>👥</Text>
                <Text style={styles.playersText}>{tournamentData.players}</Text>
              </View>
            </View>

            <View style={styles.cardBody}>
              <View style={styles.mapInfo}>
                <Text style={styles.mapName}>
                  {tournamentData.mapName || 'Arena Mode'}
                </Text>
                <Text style={styles.dateTime}>
                  {tournamentData.date} • {tournamentData.time}
                </Text>
              </View>
              <View style={styles.paymentSection}>
                <Text style={styles.paymentLabel}>Payment Received</Text>
                <Text style={styles.paymentAmount}>
                  {tournamentData.payment} PKR
                </Text>
              </View>
            </View>
          </View>

          {/* Next Button */}
          <TouchableOpacity
            style={[styles.nextButton, loading && styles.nextButtonDisabled]}
            onPress={handleNext}
            disabled={loading}
            activeOpacity={0.8}
          >
            <Text style={styles.nextButtonText}>
              {loading ? 'Please wait...' : 'Next'}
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

  // Join Tournament Section Styles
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
  prizeHeader: {
    alignItems: 'center',
    marginBottom: DIMENSIONS.spacing.sm,
  },
  prizeHeaderText: {
    fontSize: FONTS.sizes.lg,
    fontWeight: FONTS.weights.bold,
    color: COLORS.textPrimary,
  },
  prizeSubtext: {
    fontSize: FONTS.sizes.sm,
    color: COLORS.textSecondary,
  },
  prizeSection: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'flex-end',
    marginVertical: DIMENSIONS.spacing.md,
  },
  prizeItem: {
    alignItems: 'center',
  },
  prizeItemFirst: {
    transform: [{ scale: 1.1 }],
  },
  prizeAmount: {
    fontSize: FONTS.sizes.xl,
    fontWeight: FONTS.weights.bold,
    color: COLORS.textPrimary,
    marginVertical: DIMENSIONS.spacing.xs,
  },
  prizeLabel: {
    fontSize: FONTS.sizes.xs,
    color: COLORS.textSecondary,
    textAlign: 'center',
  },
  trophyContainer: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderRadius: 20,
    marginBottom: DIMENSIONS.spacing.xs,
  },
  trophyIcon: {
    fontSize: 24,
  },

  // Team Name Entry Section Styles
  teamEntrySection: {
    paddingHorizontal: DIMENSIONS.spacing.lg,
  },
  sectionHeader: {
    alignItems: 'center',
    marginBottom: DIMENSIONS.spacing.md,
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
  selectedTournamentCard: {
    backgroundColor: COLORS.surface,
    borderRadius: DIMENSIONS.borderRadius.lg,
    padding: DIMENSIONS.spacing.lg,
    marginBottom: DIMENSIONS.spacing.lg,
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
    marginBottom: DIMENSIONS.spacing.sm,
  },
  gameModeTag: {
    paddingVertical: DIMENSIONS.spacing.xs,
    paddingHorizontal: DIMENSIONS.spacing.sm,
    borderRadius: DIMENSIONS.borderRadius.sm,
  },
  gameModeText: {
    fontSize: FONTS.sizes.sm,
    fontWeight: FONTS.weights.bold,
    color: COLORS.textPrimary,
  },
  playersInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  playersIcon: {
    fontSize: 18,
    marginRight: DIMENSIONS.spacing.xs,
  },
  playersText: {
    fontSize: FONTS.sizes.md,
    fontWeight: FONTS.weights.semiBold,
    color: COLORS.textPrimary,
  },
  cardBody: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: DIMENSIONS.spacing.sm,
  },
  mapInfo: {
    flex: 1,
  },
  mapName: {
    fontSize: FONTS.sizes.md,
    fontWeight: FONTS.weights.semiBold,
    color: COLORS.textPrimary,
    marginBottom: 4,
  },
  dateTime: {
    fontSize: FONTS.sizes.sm,
    color: COLORS.textSecondary,
  },
  paymentSection: {
    alignItems: 'flex-end',
  },
  paymentLabel: {
    fontSize: FONTS.sizes.sm,
    color: COLORS.textSecondary,
    marginBottom: 4,
  },
  paymentAmount: {
    fontSize: FONTS.sizes.lg,
    fontWeight: FONTS.weights.bold,
    color: COLORS.success,
  },
  teamInputContainer: {
    marginBottom: DIMENSIONS.spacing.lg,
  },
  teamInputLabel: {
    fontSize: FONTS.sizes.sm,
    color: COLORS.textSecondary,
    marginBottom: DIMENSIONS.spacing.xs,
  },
  teamInput: {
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
    fontSize: FONTS.sizes.xs,
    color: COLORS.textSecondary,
    alignSelf: 'flex-end',
    marginTop: DIMENSIONS.spacing.xs,
  },
  nextButton: {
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
  nextButtonDisabled: {
    opacity: 0.7,
  },
  nextButtonText: {
    fontSize: FONTS.sizes.lg,
    fontWeight: FONTS.weights.bold,
    color: COLORS.textPrimary,
  },
});

export default TeamEntryScreen;
