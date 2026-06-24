import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { streakService } from '../services/streak.service';
import { useAuthStore } from '../store/auth.store';

export function useWeeklyActivity() {
  const { user } = useAuthStore();
  return useQuery({
    queryKey: ['weekly-activity', user?.id],
    queryFn: () => streakService.getWeeklyActivity(user!.id),
    enabled: !!user,
  });
}

export function useRecordActivity() {
  const { user, refreshProfile } = useAuthStore();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (xpEarned: number) => streakService.recordActivity(user!.id, xpEarned),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['weekly-activity'] });
      refreshProfile(); // update streak count in header
    },
  });
}
