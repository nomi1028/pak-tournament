import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { View, StyleSheet } from 'react-native';
import { COLORS, DIMENSIONS } from '../constants';
import DashboardScreen from '../screens/DashboardScreen';
import MyTeamsScreen from '../screens/MyTeamsScreen';
import MyTournamentsScreen from '../screens/MyTournamentsScreen';
import ProfileScreen from '../screens/ProfileScreen';
import FloatingYouTubeButton from '../components/FloatingYouTubeButton';

export type TabParamList = {
  Dashboard: undefined;
  Teams: { refreshTeams?: boolean } | undefined;
  MyTournaments: undefined;
  Profile: undefined;
};

const Tab = createBottomTabNavigator<TabParamList>();

const TabNavigator: React.FC = () => {
  return (
    <View style={styles.container}>
      <Tab.Navigator
        screenOptions={{
          headerShown: false,
          tabBarStyle: styles.tabBar,
          tabBarActiveTintColor: COLORS.accent,
          tabBarInactiveTintColor: COLORS.textSecondary,
          tabBarShowLabel: true,
          tabBarLabelStyle: styles.tabBarLabel,
        }}
      >
        <Tab.Screen
          name="Dashboard"
          component={DashboardScreen}
          options={{
            tabBarLabel: 'Home',
            tabBarIcon: ({ focused }) => (
              <View style={styles.tabIcon}>
                <View style={styles.homeIcon}>
                  <View style={[styles.homeIconRoof, { borderBottomColor: focused ? COLORS.accent : COLORS.textSecondary }]} />
                  <View style={[styles.homeIconBase, { backgroundColor: focused ? COLORS.accent : COLORS.textSecondary }]} />
                </View>
              </View>
            ),
          }}
        />
        <Tab.Screen
          name="Teams"
          component={MyTeamsScreen}
          options={{
            tabBarLabel: 'Teams',
            tabBarIcon: ({ focused }) => (
              <View style={styles.tabIcon}>
                <View style={styles.teamsIcon}>
                  <View style={styles.teamsIconGroup}>
                    <View style={[styles.teamsPerson1, { backgroundColor: focused ? COLORS.accent : COLORS.textSecondary }]} />
                    <View style={[styles.teamsPerson2, { backgroundColor: focused ? COLORS.accent : COLORS.textSecondary }]} />
                    <View style={[styles.teamsPerson3, { backgroundColor: focused ? COLORS.accent : COLORS.textSecondary }]} />
                  </View>
                </View>
              </View>
            ),
          }}
        />
        <Tab.Screen
          name="MyTournaments"
          component={MyTournamentsScreen}
          options={{
            tabBarLabel: 'My Tournaments',
            tabBarIcon: ({ focused }) => (
              <View style={styles.tabIcon}>
                <View style={styles.tournamentIcon}>
                  <View style={[styles.trophyIcon, { backgroundColor: focused ? COLORS.accent : COLORS.textSecondary }]} />
                </View>
              </View>
            ),
          }}
        />
        <Tab.Screen
          name="Profile"
          component={ProfileScreen}
          options={{
            tabBarLabel: 'Profile',
            tabBarIcon: ({ focused }) => (
              <View style={styles.tabIcon}>
                <View style={styles.personIcon}>
                  <View style={[styles.personHead, { backgroundColor: focused ? COLORS.accent : COLORS.textSecondary }]} />
                  <View style={[styles.personBody, { backgroundColor: focused ? COLORS.accent : COLORS.textSecondary }]} />
                </View>
              </View>
            ),
          }}
        />
      </Tab.Navigator>
      
      {/* Floating YouTube Button */}
      <FloatingYouTubeButton />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  tabBar: {
    backgroundColor: COLORS.surface,
    borderTopWidth: 1,
    borderTopColor: 'rgba(255, 255, 255, 0.1)',
    height: 70,
    paddingBottom: 10,
    paddingTop: 10,
  },
  tabBarLabel: {
    fontSize: 10,
    fontWeight: '500',
    marginTop: 4,
  },
  tabIcon: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 20,
  },
  tabIconActive: {
    // Remove background color and shadow - just use color change
  },
  // Home Icon
  homeIcon: {
    width: 24,
    height: 24,
    position: 'relative',
  },
  homeIconRoof: {
    width: 0,
    height: 0,
    borderLeftWidth: 12,
    borderRightWidth: 12,
    borderBottomWidth: 8,
    borderLeftColor: 'transparent',
    borderRightColor: 'transparent',
    borderBottomColor: COLORS.textSecondary,
    position: 'absolute',
    top: 0,
  },
  homeIconBase: {
    width: 16,
    height: 12,
    backgroundColor: COLORS.textSecondary,
    position: 'absolute',
    bottom: 0,
    left: 4,
  },
  // Teams Icon
  teamsIcon: {
    width: 24,
    height: 24,
    justifyContent: 'center',
    alignItems: 'center',
  },
  teamsIconGroup: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'center',
  },
  teamsPerson1: {
    width: 6,
    height: 8,
    backgroundColor: COLORS.textSecondary,
    borderRadius: 3,
    marginRight: 1,
  },
  teamsPerson2: {
    width: 6,
    height: 10,
    backgroundColor: COLORS.textSecondary,
    borderRadius: 3,
    marginRight: 1,
  },
  teamsPerson3: {
    width: 6,
    height: 6,
    backgroundColor: COLORS.textSecondary,
    borderRadius: 3,
  },
  // Tournament Icon
  tournamentIcon: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  trophyIcon: {
    width: 16,
    height: 16,
    backgroundColor: COLORS.textSecondary,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  // Person Icon
  personIcon: {
    alignItems: 'center',
  },
  personHead: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: COLORS.textSecondary,
  },
  personBody: {
    width: 12,
    height: 10,
    backgroundColor: COLORS.textSecondary,
    borderTopLeftRadius: 6,
    borderTopRightRadius: 6,
    marginTop: 2,
  },
});

export default TabNavigator;
