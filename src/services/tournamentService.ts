import { ApiMethods, handleApiError } from '../config/api';
import {
  Tournament,
  TournamentRegistration,
  TournamentStatus,
  PaymentStatus,
} from '../types';

export class TournamentService {
  // Get upcoming tournaments (public route)
  static async getUpcomingTournaments(): Promise<{ tournaments: Tournament[] }> {
    try {
      return await ApiMethods.get<{ tournaments: Tournament[] }>('/tournaments/upcoming');
    } catch (error) {
      throw new Error(handleApiError(error));
    }
  }

  // Get tournament by ID (public route)
  static async getTournamentById(id: string): Promise<{ tournament: Tournament }> {
    try {
      return await ApiMethods.get<{ tournament: Tournament }>(`/tournaments/${id}`);
    } catch (error) {
      throw new Error(handleApiError(error));
    }
  }

  // Register team for tournament (protected route)
  static async registerTeam(
    tournamentId: string,
    teamId: string,
    participatingMemberIds: string[]
  ): Promise<{ message: string }> {
    try {
      return await ApiMethods.post<{ message: string }>(
        `/tournaments/${tournamentId}/register`,
        { teamId, participatingMemberIds }
      );
    } catch (error) {
      throw new Error(handleApiError(error));
    }
  }

  // Get team members for tournament (protected route)
  static async getTeamMembersForTournament(
    tournamentId: string,
    teamId: string
  ): Promise<any> {
    try {
      return await ApiMethods.get<any>(
        `/tournaments/${tournamentId}/members?teamId=${teamId}`
      );
    } catch (error) {
      throw new Error(handleApiError(error));
    }
  }

  // Update registration payment (admin/organizer only)
  static async updateRegistrationPayment(
    tournamentId: string,
    teamId: string,
    paymentStatus: PaymentStatus,
    paymentProof?: string
  ): Promise<{ message: string }> {
    try {
      return await ApiMethods.patch<{ message: string }>(
        `/tournaments/${tournamentId}/registrations/${teamId}/payment`,
        { paymentStatus, paymentProof }
      );
    } catch (error) {
      throw new Error(handleApiError(error));
    }
  }

  // Update tournament status (admin/organizer only)
  static async updateTournamentStatus(
    id: string,
    status: TournamentStatus
  ): Promise<{ message: string; tournament: Tournament }> {
    try {
      return await ApiMethods.patch<{ message: string; tournament: Tournament }>(
        `/tournaments/${id}/status`,
        { status }
      );
    } catch (error) {
      throw new Error(handleApiError(error));
    }
  }

  // Get tournaments by status (admin/organizer only)
  static async getTournamentsByStatus(status: TournamentStatus): Promise<{ tournaments: Tournament[] }> {
    try {
      return await ApiMethods.get<{ tournaments: Tournament[] }>(`/tournaments/status/${status}`);
    } catch (error) {
      throw new Error(handleApiError(error));
    }
  }

  // Create tournament (admin/organizer only)
  static async createTournament(data: {
    name: string;
    gameMode: string;
    gameMap?: string;
    categoryId: string;
    startDate: string;
    endDate: string;
    prizePool?: number;
    maxTeams: number;
    entryFee: number;
  }): Promise<{ message: string; tournament: Tournament }> {
    try {
      return await ApiMethods.post<{ message: string; tournament: Tournament }>('/tournaments', data);
    } catch (error) {
      throw new Error(handleApiError(error));
    }
  }

  // Delete tournament (admin only)
  static async deleteTournament(id: string): Promise<{ message: string }> {
    try {
      return await ApiMethods.delete<{ message: string }>(`/tournaments/${id}`);
    } catch (error) {
      throw new Error(handleApiError(error));
    }
  }

  // Get user's registered tournaments
  static async getUserRegisteredTournaments(): Promise<{
    status: string;
    data: {
      tournaments: any[];
      count: number;
    };
  }> {
    try {
      return await ApiMethods.get<{
        status: string;
        data: {
          tournaments: any[];
          count: number;
        };
      }>('/tournaments/my-tournaments');
    } catch (error) {
      console.error('Error fetching user tournaments:', error);
      throw new Error(handleApiError(error));
    }
  }
}
