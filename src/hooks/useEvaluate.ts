import { useMutation } from '@tanstack/react-query';
import { aiService } from '../services/ai.service';
import { writingSessionService } from '../services/writingSession.service';
import { xpService } from '../services/xp.service';
import { streakService } from '../services/streak.service';
import { useWritingStore } from '../store/writing.store';
import { useAuthStore } from '../store/auth.store';

export function useEvaluate() {
  const { user, refreshProfile } = useAuthStore();
  const { currentSession, currentText, getDuration, setEvaluation, setEvaluating, setEvaluationError } = useWritingStore();

  return useMutation({
    mutationFn: async () => {
      if (!user || !currentSession) throw new Error('Sesi penulisan belum dimulai.');

      setEvaluating(true);
      setEvaluationError(null);

      try {
        // 1. Call Gemini
        const evaluation = await aiService.evaluateWriting(
          currentText,
          currentSession.mode,
          currentSession.topic ?? undefined
        );

        // 2. Calculate XP
        const xpEarned = xpService.calculateSessionXP(evaluation.overall_score);

        // 3. Save evaluation to Supabase
        await writingSessionService.saveEvaluation(
          currentSession.id,
          evaluation,
          xpEarned,
          getDuration()
        );

        // 4. Award XP
        await xpService.awardXP({
          userId: user.id,
          amount: xpEarned,
          source: 'writing_session',
          referenceId: currentSession.id,
          description: `Sesi ${currentSession.mode} — Skor ${evaluation.overall_score}`,
        });

        // 5. Update streak
        await streakService.recordActivity(user.id, xpEarned);

        // 6. Refresh profile (level, XP, streak)
        await refreshProfile();

        setEvaluation(evaluation);
        return evaluation;
      } catch (err) {
        const message = err instanceof Error ? err.message : 'Evaluasi gagal';
        setEvaluationError(message);
        throw err;
      } finally {
        setEvaluating(false);
      }
    },
  });
}
