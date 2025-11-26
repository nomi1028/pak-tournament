# API Integration Guide

This guide explains how to use the professional API structure implemented in your React Native project.

## 📁 Project Structure

```
src/
├── api/
│   └── index.ts                 # Main API exports
├── config/
│   └── api.ts                   # API client configuration
├── services/
│   ├── authService.ts          # Authentication services
│   ├── tournamentService.ts    # Tournament services
│   ├── teamService.ts          # Team services
│   └── paymentService.ts       # Payment services
├── hooks/
│   ├── useAuth.ts              # Authentication hooks
│   ├── useTournaments.ts       # Tournament hooks
│   ├── useTeams.ts             # Team hooks
│   └── usePayments.ts          # Payment hooks
├── types/
│   └── index.ts                # TypeScript type definitions
├── utils/
│   └── validation.ts           # Form validation utilities
└── providers/
    └── QueryProvider.tsx       # React Query provider
```

## 🚀 Getting Started

### 1. Import the API Structure

```typescript
// Import everything you need
import { 
  useSignup, 
  useLogin, 
  useTournaments, 
  AuthService,
  TournamentService 
} from '../api';
```

### 2. Using Hooks in Components

#### Authentication Example

```typescript
import React, { useState } from 'react';
import { useSignup, useLogin } from '../api';

const AuthScreen = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });

  // Use the signup hook
  const signupMutation = useSignup();
  const loginMutation = useLogin();

  const handleSignup = async () => {
    try {
      const result = await signupMutation.mutateAsync(formData);
      console.log('Signup successful:', result);
    } catch (error) {
      console.error('Signup failed:', error);
    }
  };

  const handleLogin = async () => {
    try {
      const result = await loginMutation.mutateAsync(formData);
      console.log('Login successful:', result);
    } catch (error) {
      console.error('Login failed:', error);
    }
  };

  return (
    // Your UI components
  );
};
```

#### Tournament Example

```typescript
import React from 'react';
import { useTournaments, useRegisterForTournament } from '../api';

const TournamentScreen = () => {
  // Get tournaments with pagination
  const { data: tournamentsData, isLoading, error } = useTournaments({
    page: 1,
    limit: 10,
  });

  // Register for tournament mutation
  const registerMutation = useRegisterForTournament();

  const handleRegister = async (tournamentId: string) => {
    try {
      await registerMutation.mutateAsync({ tournamentId });
      console.log('Registration successful');
    } catch (error) {
      console.error('Registration failed:', error);
    }
  };

  if (isLoading) return <Text>Loading...</Text>;
  if (error) return <Text>Error: {error.message}</Text>;

  return (
    <View>
      {tournamentsData?.tournaments.map(tournament => (
        <TouchableOpacity
          key={tournament.id}
          onPress={() => handleRegister(tournament.id)}
        >
          <Text>{tournament.title}</Text>
        </TouchableOpacity>
      ))}
    </View>
  );
};
```

### 3. Using Services Directly

```typescript
import { AuthService, TournamentService } from '../api';

// Direct service usage (useful for non-React contexts)
const handleDirectAPI = async () => {
  try {
    // Login
    const authResult = await AuthService.login({
      email: 'user@example.com',
      password: 'password123',
    });

    // Get tournaments
    const tournaments = await TournamentService.getTournaments({
      page: 1,
      limit: 10,
    });

    console.log('Auth:', authResult);
    console.log('Tournaments:', tournaments);
  } catch (error) {
    console.error('API Error:', error);
  }
};
```

## 🔧 Configuration

### API Base URL

Update the base URL in `src/config/api.ts`:

```typescript
export const API_CONFIG = {
  BASE_URL: __DEV__ 
    ? 'http://localhost:3000/api'           // Development
    : 'https://your-production-api.com/api', // Production
  TIMEOUT: 10000,
  RETRY_ATTEMPTS: 3,
};
```

### Environment Variables

For different environments, you can use environment variables:

```typescript
// In your .env file
API_BASE_URL=http://localhost:3000/api
API_TIMEOUT=10000
```

## 📝 Available Hooks

### Authentication Hooks

- `useSignup()` - User registration
- `useLogin()` - User login
- `useSocialLogin()` - Social media login
- `useSendOTP()` - Send OTP to phone
- `useVerifyOTP()` - Verify OTP
- `useLogout()` - User logout
- `useCurrentUser()` - Get current user
- `useUpdateProfile()` - Update user profile
- `useChangePassword()` - Change password
- `useForgotPassword()` - Forgot password
- `useResetPassword()` - Reset password

### Tournament Hooks

- `useTournaments(params)` - Get tournaments with pagination
- `useTournament(id)` - Get tournament by ID
- `useSearchTournaments(params)` - Search tournaments
- `useUpcomingTournaments()` - Get upcoming tournaments
- `useOngoingTournaments()` - Get ongoing tournaments
- `useUserRegistrations()` - Get user's registrations
- `useRegisterForTournament()` - Register for tournament
- `useCancelRegistration()` - Cancel registration

### Team Hooks

- `useTeams(params)` - Get teams with pagination
- `useTeam(id)` - Get team by ID
- `useMyTeams()` - Get user's teams
- `useTeamMembers(teamId)` - Get team members
- `useCreateTeam()` - Create new team
- `useJoinTeam()` - Join team
- `useLeaveTeam()` - Leave team
- `useInviteToTeam()` - Invite user to team

### Payment Hooks

- `usePayment(id)` - Get payment by ID
- `useMyPayments(params)` - Get user's payments
- `usePaymentHistory(params)` - Get payment history
- `usePaymentMethods()` - Get available payment methods
- `useCreatePayment()` - Create payment
- `useProcessPayment()` - Process payment
- `useVerifyPayment()` - Verify payment

## 🛡️ Error Handling

All hooks and services include built-in error handling:

```typescript
const { data, error, isLoading } = useTournaments();

if (error) {
  // Error is automatically handled and formatted
  console.error('Error:', error.message);
}
```

## 🔄 Loading States

All mutations provide loading states:

```typescript
const signupMutation = useSignup();

// Check loading state
if (signupMutation.isPending) {
  return <LoadingSpinner />;
}

// Check success state
if (signupMutation.isSuccess) {
  console.log('Signup successful!');
}
```

## 📱 Form Validation

Use the built-in validation utilities:

```typescript
import { validateSignupForm, validateEmail } from '../utils/validation';

const handleSubmit = () => {
  const validation = validateSignupForm(formData);
  
  if (!validation.isValid) {
    setErrors(validation.errors);
    return;
  }
  
  // Proceed with API call
};
```

## 🔐 Token Management

Authentication tokens are automatically managed:

- Tokens are stored securely using AsyncStorage
- Automatic token refresh on API calls
- Automatic logout on token expiration
- Authorization headers are automatically added

## 🎯 Best Practices

1. **Use Hooks for React Components**: Always use hooks for API calls in React components
2. **Use Services for Non-React Contexts**: Use services directly in utility functions or non-React code
3. **Handle Loading States**: Always show loading indicators during API calls
4. **Error Handling**: Implement proper error handling and user feedback
5. **Form Validation**: Use the validation utilities before making API calls
6. **TypeScript**: Leverage TypeScript types for better development experience

## 🔧 Customization

### Adding New Services

1. Create a new service file in `src/services/`
2. Add corresponding hooks in `src/hooks/`
3. Export from `src/api/index.ts`

### Adding New Types

Add new types to `src/types/index.ts` and export them.

### Custom Error Handling

Modify the error handling in `src/config/api.ts` to match your backend's error format.

## 📞 Support

For questions or issues with the API integration, refer to:
- React Query documentation
- Axios documentation
- Your backend API documentation
