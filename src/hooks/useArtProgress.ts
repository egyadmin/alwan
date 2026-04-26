import { useEffect } from 'react';
import useArtStore from '../store/artStore';

export const useArtProgress = () => {
  const {
    points,
    level,
    skills,
    achievements,
    artworks,
    addPoints,
    updateSkill,
    updateAchievement,
  } = useArtStore();

  useEffect(() => {
    checkAchievements();
  }, [points, skills, artworks]);

  const checkAchievements = () => {
    // Check for skill mastery achievements
    Object.entries(skills).forEach(([skill, level]) => {
      if (level >= 50) {
        updateAchievement(`${skill}_master`, 100);
      }
    });

    // Check for points-based achievements
    if (points >= 1000) {
      updateAchievement('art_enthusiast', 100);
    }

    // Check for artwork collection achievements
    if (artworks.length >= 10) {
      updateAchievement('art_collector', 100);
    }
  };

  const calculateLevelProgress = () => {
    const pointsInLevel = points % 1000;
    return (pointsInLevel / 1000) * 100;
  };

  const getNextLevelPoints = () => {
    return (level * 1000) - points;
  };

  return {
    points,
    level,
    skills,
    achievements,
    levelProgress: calculateLevelProgress(),
    nextLevelPoints: getNextLevelPoints(),
    addPoints,
    updateSkill,
  };
};