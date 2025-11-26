import { ApiMethods, handleApiError } from '../config/api';
import {
  User,
  SignupData,
  LoginData,
  AuthResponse,
  ProfileResponse,
} from '../types';

export class AuthService {
  // User registration
  static async signup(data: SignupData): Promise<AuthResponse> {
    try {
      // Remove confirmPassword before sending to backend
      const { confirmPassword, ...signupPayload } = data;
      return await ApiMethods.post<AuthResponse>('/auth/register', signupPayload);
    } catch (error) {
      throw new Error(handleApiError(error));
    }
  }

  // User login
  static async login(data: LoginData): Promise<AuthResponse> {
    try {
      return await ApiMethods.post<AuthResponse>('/auth/login', data);
    } catch (error) {
      throw new Error(handleApiError(error));
    }
  }

  // Get current user profile
  static async getCurrentUser(): Promise<User> {
    try {
      const response = await ApiMethods.get<ProfileResponse>('/auth/profile');
      return response.user;
    } catch (error) {
      throw new Error(handleApiError(error));
    }
  }

  // Logout (client-side only, since backend doesn't have logout endpoint)
  static async logout(): Promise<{ message: string }> {
    try {
      // Just return success message, actual logout is handled by removing token
      return { message: 'Logged out successfully' };
    } catch (error) {
      throw new Error(handleApiError(error));
    }
  }
}
