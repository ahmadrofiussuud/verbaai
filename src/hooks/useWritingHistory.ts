import { useQuery } from '@tanstack/react-query';
import { writingSessionService } from '../services/writingSession.service';
import { useAuthStore } from '../store/auth.store';

export function useWritingHistory(page = 0) {
  const { user } = useAuthStore();
  return useQuery({
    queryKey: ['writing-history', user?.id, page],
    queryFn: () => writingSessionService.getHistory(user!.id, page),
    enabled: !!user,
  });
}

export function useWritingStats() {
  const { user } = useAuthStore();
  return useQuery({
    queryKey: ['writing-stats', user?.id],
    queryFn: () => writingSessionService.getStats(user!.id),
    enabled: !!user,
  });
}
