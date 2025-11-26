import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useUser } from '../contexts/UserContext';
import SplashScreen from '../screens/SplashScreen';
import OnboardingScreen from '../screens/OnboardingScreen';
import SocialSignupScreen from '../screens/SocialSignupScreen';
import SignupFormScreen from '../screens/SignupFormScreen';
import LoginScreen from '../screens/LoginScreen';
import OTPScreen from '../screens/OTPScreen';
import CongratulationsScreen from '../screens/CongratulationsScreen';
import CongratulationsTeamScreen from '../screens/CongratulationsTeamScreen';
import TeamEntryScreen from '../screens/TeamEntryScreen';
import TeamMembersScreen from '../screens/TeamMembersScreen';
import TournamentSuccessScreen from '../screens/TournamentSuccessScreen';
import PaymentScreen from '../screens/PaymentScreen';
import PaymentSuccessScreen from '../screens/PaymentSuccessScreen';
import TeamSelectionScreen from '../screens/TeamSelectionScreen';
import TeamDetailsScreen from '../screens/TeamDetailsScreen';
import CreateTeamScreen from '../screens/CreateTeamScreen';
import TabNavigator from './TabNavigator';

export type RootStackParamList = {
  Splash: undefined;
  Onboarding: undefined;
  SocialSignup: undefined;
  SignupForm: undefined;
  Login: undefined;
  OTP: undefined;
  Congratulations: undefined;
  CongratulationsTeam: { tournamentData: any };
  TeamEntry: { tournamentData: any };
  TeamMembers: { tournamentData: any };
  TournamentSuccess: { tournamentData: any };
  Payment: { 
    tournamentData: any; 
    teamData?: any; 
    registrationData?: any; 
  };
  PaymentSuccess: { tournamentData: any; paymentMethod: string };
  TeamDetails: { team: any };
  CreateTeam: undefined;
  AddTeamMember: { team: any };
  TeamSelection: { tournamentData: any };
  MainApp: { screen?: string; params?: any } | undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

const AppNavigator: React.FC = () => {
  const { user, isLoading } = useUser();

  // Show splash screen while loading user data
  if (isLoading) {
    return (
      <NavigationContainer>
        <Stack.Navigator screenOptions={{ headerShown: false }}>
          <Stack.Screen name="Splash" component={SplashScreen} />
        </Stack.Navigator>
      </NavigationContainer>
    );
  }

  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName={user ? "MainApp" : "Splash"}
        screenOptions={{
          headerShown: false,
          gestureEnabled: true,
          animation: 'slide_from_right',
        }}
      >
        {!user ? (
          // Auth screens - only show when user is not logged in
          <>
            <Stack.Screen name="Splash" component={SplashScreen} />
            <Stack.Screen name="Onboarding" component={OnboardingScreen} />
            <Stack.Screen name="SocialSignup" component={SocialSignupScreen} />
            <Stack.Screen name="SignupForm" component={SignupFormScreen} />
            <Stack.Screen name="Login" component={LoginScreen} />
            <Stack.Screen name="OTP" component={OTPScreen} />
          </>
        ) : (
          // Main app screens - only show when user is logged in
          <>
            <Stack.Screen name="MainApp" component={TabNavigator} />
            <Stack.Screen name="TeamEntry" component={TeamEntryScreen} />
            <Stack.Screen name="TeamMembers" component={TeamMembersScreen} />
            <Stack.Screen name="CongratulationsTeam" component={CongratulationsTeamScreen} />
            <Stack.Screen name="TournamentSuccess" component={TournamentSuccessScreen} />
            <Stack.Screen name="Payment" component={PaymentScreen} />
            <Stack.Screen name="PaymentSuccess" component={PaymentSuccessScreen} />
            <Stack.Screen name="TeamSelection" component={TeamSelectionScreen} />
            <Stack.Screen name="TeamDetails" component={TeamDetailsScreen} />
            <Stack.Screen name="CreateTeam" component={CreateTeamScreen} />
            <Stack.Screen name="Congratulations" component={CongratulationsScreen} />
          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default AppNavigator;
