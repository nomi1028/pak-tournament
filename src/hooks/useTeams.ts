import { useState, useEffect } from 'react';
import { TeamService } from '../services/teamService';
import { Team } from '../types';

export interface UseTeamsReturn {
  teams: Team[];
  loading: boolean;
  error: string | null;
  refetch: () => Promise<void>;
  createTeam: (name: string) => Promise<void>;
  deleteTeam: (id: string) => Promise<void>;
  addTeamMember: (teamId: string, memberData: any) => Promise<void>;
}

export const useTeams = (): UseTeamsReturn => {
  const [teams, setTeams] = useState<Team[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const fetchTeams = async (): Promise<void> => {
    try {
      setLoading(true);
      setError(null);
      const response = await TeamService.getMyTeams();
      setTeams(response.teams);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch teams');
      console.error('Error fetching teams:', err);
    } finally {
      setLoading(false);
    }
  };

  const createTeam = async (name: string): Promise<void> => {
    try {
      setError(null);
      await TeamService.createTeam(name);
      await fetchTeams(); // Refresh the list
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to create team');
      throw err;
    }
  };

  const deleteTeam = async (id: string): Promise<void> => {
    try {
      setError(null);
      await TeamService.deleteTeam(id);
      await fetchTeams(); // Refresh the list
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to delete team');
      throw err;
    }
  };

  const addTeamMember = async (teamId: string, memberData: any): Promise<void> => {
    try {
      setError(null);
      await TeamService.addTeamMember(teamId, memberData);
      await fetchTeams(); // Refresh the list
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to add team member');
      throw err;
    }
  };

  useEffect(() => {
    fetchTeams();
  }, []);

  return {
    teams,
    loading,
    error,
    refetch: fetchTeams,
    createTeam,
    deleteTeam,
    addTeamMember,
  };
};