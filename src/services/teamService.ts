import { ApiMethods, handleApiError } from '../config/api';
import { Team, TeamMember } from '../types';

export class TeamService {
  // Create a new team
  static async createTeam(name: string): Promise<{ message: string; team: Team }> {
    try {
      return await ApiMethods.post<{ message: string; team: Team }>('/teams', { name });
    } catch (error) {
      throw new Error(handleApiError(error));
    }
  }

  // Get team by ID
  static async getTeamById(id: string): Promise<{ team: Team }> {
    try {
      return await ApiMethods.get<{ team: Team }>(`/teams/${id}`);
    } catch (error) {
      throw new Error(handleApiError(error));
    }
  }

  // Get user's teams
  static async getMyTeams(): Promise<{ teams: Team[] }> {
    try {
      const timestamp = Date.now();
      return await ApiMethods.get<{ teams: Team[] }>(`/teams/my-teams?t=${timestamp}`);
    } catch (error) {
      throw new Error(handleApiError(error));
    }
  }

  // Delete team
  static async deleteTeam(id: string): Promise<{ message: string }> {
    try {
      return await ApiMethods.delete<{ message: string }>(`/teams/${id}`);
    } catch (error) {
      throw new Error(handleApiError(error));
    }
  }

  // Add team member
  static async addTeamMember(
    teamId: string,
    memberData: {
      gameUsername: string;
      pubgMobileId?: string;
      pubgPcId?: string;
      pubgLiteId?: string;
    }
  ): Promise<{ message: string; member: TeamMember }> {
    try {
      return await ApiMethods.post<{ message: string; member: TeamMember }>(
        `/teams/${teamId}/members`,
        memberData
      );
    } catch (error) {
      throw new Error(handleApiError(error));
    }
  }

  // Update team member
  static async updateTeamMember(
    teamId: string,
    memberId: string,
    memberData: {
      gameUsername?: string;
      pubgMobileId?: string;
      pubgPcId?: string;
      pubgLiteId?: string;
    }
  ): Promise<{ message: string; member: TeamMember }> {
    try {
      return await ApiMethods.put<{ message: string; member: TeamMember }>(
        `/teams/${teamId}/members/${memberId}`,
        memberData
      );
    } catch (error) {
      throw new Error(handleApiError(error));
    }
  }

  // Remove team member
  static async removeTeamMember(
    teamId: string,
    memberId: string
  ): Promise<{ message: string }> {
    try {
      return await ApiMethods.delete<{ message: string }>(
        `/teams/${teamId}/members/${memberId}`
      );
    } catch (error) {
      throw new Error(handleApiError(error));
    }
  }
}