import { useState, useEffect } from 'react';
import { TournamentService } from '../services/tournamentService';
import { Tournament } from '../types';

export interface UseTournamentsReturn {
  tournaments: Tournament[];
  loading: boolean;
  error: string | null;
  refetch: () => Promise<void>;
}

export const useTournaments = (): UseTournamentsReturn => {
  const [tournaments, setTournaments] = useState<Tournament[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const fetchTournaments = async (): Promise<void> => {
    try {
      setLoading(true);
      setError(null);
      const response = await TournamentService.getUpcomingTournaments();
      setTournaments(response.tournaments);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch tournaments');
      console.error('Error fetching tournaments:', err);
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