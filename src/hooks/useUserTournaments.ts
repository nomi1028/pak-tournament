import { useState, useEffect } from 'react';
import { TournamentService } from '../services/tournamentService';
import { UserRegisteredTournament } from '../types';

export interface UseUserTournamentsReturn {
  tournaments: UserRegisteredTournament[];
  loading: boolean;
  error: string | null;
  refetch: () => Promise<void>;
}

export const useUserTournaments = (): UseUserTournamentsReturn => {
  const [tournaments, setTournaments] = useState<UserRegisteredTournament[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const fetchTournaments = async (): Promise<void> => {
    try {
      setLoading(true);
      setError(null);
      console.log('Fetching user tournaments');
      const response = await TournamentService.getUserRegisteredTournaments();
      console.log('Response:', response);
      setTournaments(response.data.tournaments || []);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch tournaments');
      console.error('Error fetching user tournaments:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTournaments();
  }, []);

  return {
    tournaments,
    loading,
    error,
    refetch: fetchTournaments,
  };
};
