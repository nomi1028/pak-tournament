import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { AuthService } from '../services/authService';
import { TokenManager } from '../config/api';
import {
  SignupData,
  LoginData,
  AuthResponse,
  User,
} from '../types';

// Auth Query Keys
export const authKeys = {
  all: ['auth'] as const,
  user: () => [...authKeys.all, 'user'] as const,
};

// Get current user hook
export const useCurrentUser = () => {
  return useQuery({
    queryKey: authKeys.user(),
    queryFn: AuthService.getCurrentUser,
    staleTime: 5 * 60 * 1000, // 5 minutes
    retry: 1,
  });
};

// Signup mutation hook
export const useSignup = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: AuthService.signup,
    onSuccess: async (data: AuthResponse) => {
      await TokenManager.setToken(data.token);
      queryClient.setQueryData(authKeys.user(), data.user);
    },
  });
};

// Login mutation hoo
export const useLogin = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: AuthService.login,
    onSuccess: async (data: AuthResponse) => {
      console.log('Login successful', data);
      await TokenManager.setToken(data.token);
      queryClient.setQueryData(authKeys.user(), data.user);
    },
    onError: (error: any) => {
      console.log('Login error', error);
    },
  });
};

// Logout mutation hook
export const useLogout = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: AuthService.logout,
    onSuccess: async () => {
      await TokenManager.removeToken();
      queryClient.clear();
    },
  });
};
