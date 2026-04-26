import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface PetroglyphState {
  currentLevel: number;
  score: number;
  completedLevels: number[];
  achievements: {
    [key: string]: boolean;
  };
  progress: {
    [key: string]: number;
  };
  addScore: (points: number) => void;
  completeLevel: (levelId: number) => void;
  unlockAchievement: (achievementId: string) => void;
  updateProgress: (levelId: string, progress: number) => void;
}

const usePetroglyphStore = create<PetroglyphState>()(
  persist(
    (set) => ({
      currentLevel: 1,
      score: 0,
      completedLevels: [],
      achievements: {},
      progress: {},

      addScore: (points) =>
        set((state) => ({
          score: state.score + points,
        })),

      completeLevel: (levelId) =>
        set((state) => ({
          completedLevels: [...state.completedLevels, levelId],
          currentLevel: levelId + 1,
        })),

      unlockAchievement: (achievementId) =>
        set((state) => ({
          achievements: {
            ...state.achievements,
            [achievementId]: true,
          },
        })),

      updateProgress: (levelId, progress) =>
        set((state) => ({
          progress: {
            ...state.progress,
            [levelId]: Math.max(progress, state.progress[levelId] || 0),
          },
        })),
    }),
    {
      name: 'petroglyph-progress',
    }
  )
);

export default usePetroglyphStore;