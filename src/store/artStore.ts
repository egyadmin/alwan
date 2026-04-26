import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface ArtProgress {
  completedChallenges: string[];
  unlockedPeriods: string[];
  points: number;
  level: number;
  skills: {
    [key: string]: number;
  };
  achievements: {
    [key: string]: {
      progress: number;
      completed: boolean;
    };
  };
  artworks: {
    id: string;
    title: string;
    imageUrl: string;
    period: string;
    createdAt: string;
  }[];
}

interface ArtStore extends ArtProgress {
  addPoints: (points: number) => void;
  completeChallenge: (challengeId: string) => void;
  unlockPeriod: (periodId: string) => void;
  updateSkill: (skillId: string, value: number) => void;
  saveArtwork: (artwork: { title: string; imageUrl: string; period: string }) => void;
  updateAchievement: (achievementId: string, progress: number) => void;
}

const useArtStore = create<ArtStore>()(
  persist(
    (set) => ({
      completedChallenges: [],
      unlockedPeriods: ['rock-art'],
      points: 0,
      level: 1,
      skills: {
        drawing: 0,
        design: 0,
        history: 0,
        composition: 0,
        color: 0,
      },
      achievements: {},
      artworks: [],

      addPoints: (points) =>
        set((state) => ({
          points: state.points + points,
          level: Math.floor((state.points + points) / 1000) + 1,
        })),

      completeChallenge: (challengeId) =>
        set((state) => ({
          completedChallenges: [...state.completedChallenges, challengeId],
        })),

      unlockPeriod: (periodId) =>
        set((state) => ({
          unlockedPeriods: [...state.unlockedPeriods, periodId],
        })),

      updateSkill: (skillId, value) =>
        set((state) => ({
          skills: {
            ...state.skills,
            [skillId]: Math.min(100, Math.max(0, state.skills[skillId] + value)),
          },
        })),

      saveArtwork: (artwork) =>
        set((state) => ({
          artworks: [
            {
              id: Date.now().toString(),
              createdAt: new Date().toISOString(),
              ...artwork,
            },
            ...state.artworks,
          ],
        })),

      updateAchievement: (achievementId, progress) =>
        set((state) => ({
          achievements: {
            ...state.achievements,
            [achievementId]: {
              progress,
              completed: progress >= 100,
            },
          },
        })),
    }),
    {
      name: 'art-progress',
    }
  )
);

export default useArtStore;